from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,o in [("desktop",{"viewport":{"width":1440,"height":900}}),("mobile",{"viewport":{"width":390,"height":844},"has_touch":True,"is_mobile":True}),("reduced",{"reduced_motion":"reduce"})]:
        g=b.new_page(**o);errs=[];g.on("pageerror",lambda e:errs.append(str(e)));g.on("console",lambda m:m.type=="error" and errs.append(m.text))
        g.goto("http://localhost:3000");g.get_by_role("button",name="Skip intro").click()
        g.screenshot(path=f"/home/claude/{name}.png")
        btn=lambda n:g.get_by_role("button",name=n,exact=True)
        btn("Monatan Hospital").click();assert g.get_by_text("1 projects shown").is_visible()
        btn("All").click();ul=g.locator("ul[aria-label=Projects]");btn("Next").click();g.wait_for_timeout(800);assert ul.evaluate("e=>e.scrollLeft")>0
        g.get_by_role("tab",name="Websites").focus();g.keyboard.press("ArrowRight");assert g.get_by_role("tab",name="Web apps").get_attribute("aria-selected")=="true"
        c=g.locator("#idcard");c.focus();g.keyboard.press("Enter");assert "back" in c.get_attribute("aria-label")
        c.scroll_into_view_if_needed();g.wait_for_timeout(800);c.click();assert "front" in c.get_attribute("aria-label")
        g.wait_for_timeout(700);a=c.bounding_box();g.mouse.move(a["x"]+100,a["y"]+100);g.mouse.down();g.mouse.move(a["x"]+160,a["y"]+130,steps=8);g.mouse.up();g.wait_for_timeout(500);assert c.bounding_box()["x"]!=a["x"]
        for n in ["Web app","Startup","Only an idea","Manual work"]:btn(n).click()
        assert "Web app first version" in g.locator("#result").inner_text()
        assert "need=Web+app&who=Startup" in g.locator("#inquire").get_attribute("href")
        btn("Design X-Ray").click();assert g.get_by_role("note").count()==8;btn("Design X-Ray").click()
        btn("Sound off").click();assert btn("Sound on").is_visible()
        btn("Simple").click();assert "simple" in g.locator("html").get_attribute("class")
        g.locator("#process li").nth(3).evaluate("e=>e.scrollIntoView({block:'center'})");g.wait_for_timeout(600);assert g.locator("#bar").get_attribute("style")=="width: 80%;"
        g.locator("#note").fill("Hello");assert g.get_by_role("link",name="Send on WhatsApp").is_visible()
        btn("Square 1 empty").click();assert btn("Square 1 X").is_visible()
        over=g.evaluate("document.documentElement.scrollWidth-innerWidth");print(name,"pass, overflow",over,"errors",errs)
        g.close()
    b.close()
