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
k.loadSprite("sword", "sprites/anduril.jpg")
//loadHappy();

//k.loadRoot("./"); // A good idea for Itch.io publishing later
//k.loadSprite("bean", "sprites/bean.png");

//k.add([k.pos(120, 80), k.sprite("bean")]);

//for (let key of Object.keys(k))
//    console.log(key);

scene("game", () => {
    addWelcomeText();

    let position = [0, 0];

    const berk = add([
        sprite("Skimage"),
        pos(position[0], position[1]),
        scale(.7),
        anchor("topleft"),
        rotate(0),
    ]);

    const sword = add([
        sprite("sword"),
        pos(position[0] + 280, position[1] + 250),
        scale(0.3),
        anchor("center"),
        rotate(210)
    ]);

    berk.hp = 100;

    const hpbar = add([
        pos(10, 10),
        rect(berk.hp * 5, 10),
        color('#ff0000')
    ]);

    //for (let key of Object.keys(sword))
    //    console.log(key);

    // move left by SPEED pixels per frame every frame when left arrow key is being held down
    let speed = 10;
    sword.offset = 0;
    sword.gravity = 0;

    onKeyDown("left", () => {
        position[0] -= speed;
        berk.moveTo(position[0], position[1]);
        sword.moveTo(position[0] + 280 + sword.offset, position[1] + 250);
    });

    onKeyDown("right", () => {
        position[0] += speed;
        berk.moveTo(position[0], position[1]);
        sword.moveTo(position[0] + 280 + sword.offset, position[1] + 250);
    });

    onKeyDown("up", () => {
        position[1] -= speed;
        berk.moveTo(position[0], position[1]);
        sword.moveTo(position[0] + 280 + sword.offset, position[1] + 250);
    });

    onKeyDown("down", () => {
        position[1] += speed;
        berk.moveTo(position[0], position[1]);
        sword.moveTo(position[0] + 280 + sword.offset, position[1] + 250);
    });

    berk.onUpdate(() => {
        hpbar.width = berk.hp * 5;
    });

    sword.onUpdate(() => {
        sword.offset += sword.gravity;
        sword.gravity -= 0.5;

        sword.offset = Math.max(0, sword.offset);
        sword.moveTo(position[0] + 280 + sword.offset, position[1] + 250);
    });

    onClick(() => {
        if (sword.offset == 0) {
            sword.gravity = 10;
            berk.hp -= 10;
        }
    });
});

k.go("game")

//k.onClick(() => k.addKaboom(k.mousePos()));
