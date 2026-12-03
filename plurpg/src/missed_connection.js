export function missedConnectionScene(k) {
k.loadSprite("lonely_berk", "sprites/lonely_berk.jpg");
k.loadSprite("miss_connection", "sprites/miss_connection.jpg");
    
         const txt = add([
        text("My Heart is Berking When You're Away", { align: "center" }),
        pos(center().add(0, -130)),
        anchor("center"),

        
    ]);

    const berk = add([
        sprite("lonely_berk"),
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

    const miss_connection = add([
        sprite("miss_connection"),
        pos(900,900),
        scale(.7),
        anchor("topleft"),
        rotate(0),
    ]);
    // move left by SPEED pixels per frame every frame when left arrow key is being held down
    onKeyDown("a", () => {
        miss_connection.move(-100, 0)
    });

    onKeyDown("d", () => {
        miss_connection.move(100, 0)
    });

    onKeyDown("w", () => {
        miss_connection.move(0, -100)
    });

    onKeyDown("s", () => {
        miss_connection.move(0, 100)
    });
    }
