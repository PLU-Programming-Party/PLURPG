import kaplay from "kaplay";
// import "kaplay/global"; // uncomment if you want to use without the k. prefix

const k = kaplay();

function addWelcomeText() {
    const txt = add([
        text("Welcome to\n KAPLAYGROUND\n 2.5.4", { align: "center" }),
        pos(center().add(0, -130)),
        anchor("center"),
    ]);

    return txt;
}

addWelcomeText();

//loadSprite("mark", "assets/sprites/mark.png");
k.loadSprite("Skimage", "sprites/Skimage.png");
//loadHappy();

//k.loadRoot("./"); // A good idea for Itch.io publishing later
//k.loadSprite("bean", "sprites/bean.png");

//k.add([k.pos(120, 80), k.sprite("bean")]);

scene("game", () => {
    addWelcomeText();
    const berk = add([
        sprite("Skimage"),
        pos(0,0),
        scale(.7),
        anchor("topleft"),
        rotate(0),
    ]);
    // move left by SPEED pixels per frame every frame when left arrow key is being held down
    onKeyDown("left", () => {
        berk.move(-100, 0)
    });

    onKeyDown("right", () => {
        berk.move(100, 0)
    });

    onKeyDown("up", () => {
        berk.move(0, -100)
    });

    onKeyDown("down", () => {
        berk.move(0, 100)
    });
});

k.go("game")

//k.onClick(() => k.addKaboom(k.mousePos()));
