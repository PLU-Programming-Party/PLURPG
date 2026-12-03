import kaplay from "kaplay";
// import "kaplay/global"; // uncomment if you want to use without the k. prefix

const k = kaplay();

function addWelcomeText() {
    const txt = add([
      text(`Welcome to\n KAPLAYGROUND\n 2.5.4\n(${k.width()}, ${k.height()})`, { align: "center" }),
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
        anchor("center"),
        rotate(0),
    ]);

    const carShape = [
        [0, 55], [12, 55], [28, 16], [4, 5],
        [72, 5], [84, 4], [1, 52], [1, 82],
        [0, 82],
    ];

  drawUVQuad({
    width: 100,
    height: 100,
    flipX: false,
    flipy: false,
  });

  onDraw(() => {
      drawPolygon({
        pts: [
          vec2(0, 55),
          vec2(12, 55),
          vec2(28, 16),
          vec2(4, 5),
          vec2(72, 5),
          vec2(84, 4),
          vec2(1, 52),
          vec2(0, 82),
          
        ],
          pos: vec2(200, 150),
          color: rgb(0, 128, 255),
          radius: 4,
      });
  });
    // move left by SPEED pixels per frame every frame when left arrow key is being held down

  let xvel = 0
  let yvel = 0
  let rvel = 0

  
    onKeyDown("left", () => {
        xvel -= 4
    });

    onKeyDown("right", () => {
        xvel += 4
    });

    onKeyDown("up", () => {
        yvel -= 4
    });

    onKeyDown("down", () => {
        yvel += 4
    });

    onKeyDown("r", () => {
      rvel += 1
    })

  onUpdate(() => {

    if (berk.x < 0 || berk.x > k.width()) {
        xvel = 0
    }

    
    if (berk.y < 0 || berk.y > k.height()) {
        yvel = 0
    }

    
    
    berk.move(xvel, yvel)
    berk.angle += rvel

      if (xvel > 0) {
        xvel -= 1
      } else if (xvel < 0) {
        xvel += 1
    }

    if (rvel > 0) {
      rvel = Math.max(0, rvel - 0.75)
    }

      if (yvel > 0) {
        yvel -= 1
      } else if (yvel < 0) {
        yvel += 1
      }
      
    })
  
});

k.go("game")

//k.onClick(() => k.addKaboom(k.mousePos()));
