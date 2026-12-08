import {
  Actor,
  Scene,
  Keys,
  PointerButton,
  PointerEvent,
  vec,
  Side,
  Collider,
  CollisionContact,
  CollisionType,
  Engine,
  SpriteSheet,
} from "excalibur";
//import { Resources } from "./resources";
import { PLAYER_CONFIG } from "../config/PlayerConfig";
import { WEAPON_CONFIG } from "../config/WeaponConfig";
import { AmmoIndicator } from "../ui/AmmoIndicator";
import { Weapon } from "./objects/Weapon";
import { Resources } from "../resources/resources";


export class Player extends Actor {
  private isCharging = false;
  private weapon: Weapon;
  private ammoIndicator: AmmoIndicator;
  private sprites = SpriteSheet.fromImageSource({
    image: Resources.Main,
    grid: { rows: 2, columns: 3, spriteWidth: this.width, spriteHeight: this.height }
  });

  constructor(scene: Scene, ammoIndicator: AmmoIndicator) {
    super({
      name: 'Player',
      pos: vec(350, 150),
      width: PLAYER_CONFIG.width,
      height: PLAYER_CONFIG.height,
      // anchor: vec(0, 0), // Actors default center colliders and graphics with anchor (0.5, 0.5)
      collisionType: CollisionType.Active, // Collision Type Active means this participates in collisions read more https://excaliburjs.com/docs/collisiontypes
    });

    this.collider.useBoxCollider(
      PLAYER_CONFIG.colliderWidth,
      PLAYER_CONFIG.colliderHeight

    );
    
    this.graphics.use(this.sprites.getSprite(0,0))

    this.weapon = new Weapon(scene);
    this.ammoIndicator = ammoIndicator;
  }


  override onInitialize(engine: Engine) {

    this.setupMouse(engine);
  }

  override onPreUpdate(engine: Engine, elapsedMs: number): void {
    // Put any update logic here runs every frame before Actor builtins
    let x = 0;
    let y = 0;

    if (engine.input.keyboard.isHeld(Keys.W)) y -= 1;
    if (engine.input.keyboard.isHeld(Keys.S)) y += 1;
    if (engine.input.keyboard.isHeld(Keys.D)) x += 1;
    if (engine.input.keyboard.isHeld(Keys.A)) x -= 1;

    const direction = vec(x, y);

    if (direction.magnitude > 0) {
      this.vel = direction.normalize().scale(PLAYER_CONFIG.speed); //melhorar movimento e adicionar corrida
    } else {
      this.vel = vec(0, 0);
    }

    this.handleMouseAim(engine);

    if (engine.input.keyboard.wasPressed(Keys.R)) this.weapon.quickReload();

    //this.weapon.setCharging(this.isCharging);

    this.ammoIndicator.pos = this.pos.add(vec(0, WEAPON_CONFIG.hudDistance));
    this.ammoIndicator.updateAmmo(this.weapon.currentCharge);
  }

  override onPostUpdate(engine: Engine, elapsedMs: number): void {
    // Put any update logic here runs every frame after Actor builtins
  }

  override onPreCollisionResolve(self: Collider, other: Collider, side: Side, contact: CollisionContact): void {
    // Called before a collision is resolved, if you want to opt out of this specific collision call contact.cancel()
  }

  override onPostCollisionResolve(self: Collider, other: Collider, side: Side, contact: CollisionContact): void {
    // Called every time a collision is resolved and overlap is solved
  }

  override onCollisionStart(self: Collider, other: Collider, side: Side, contact: CollisionContact): void {
    // Called when a pair of objects are in contact
  }

  override onCollisionEnd(self: Collider, other: Collider, side: Side, lastContact: CollisionContact): void {
    // Called when a pair of objects separates
  }

  private setupMouse(engine: Engine): void {
    const pointer = engine.input.pointers.primary;

    pointer.on("down", (pointerEvent: PointerEvent) => {
      if (pointerEvent.button === PointerButton.Left) {
        this.isCharging = true;
      }
    });

    pointer.on("up", (pointerEvent: PointerEvent) => {
      if (pointerEvent.button === PointerButton.Left) {
        if (this.isCharging) {
          this.isCharging = false;
          this.shoot(engine);
        }
      }
    });

    pointer.on("cancel", () => {
      this.isCharging = false;
    });
  }

  private handleMouseAim(engine: Engine): void {
    const mousePosition = engine.input.pointers.primary.lastWorldPos;//opcional: usar pos da tela (lastScreenPos) e converter

    if (!mousePosition) return;

    const direction = mousePosition.sub(this.pos);

    if (direction.magnitude === 0) return;

    if (direction.x < 0) this.graphics.flipHorizontal = true;
    else this.graphics.flipHorizontal = false;

    //this.rotation = direction.toAngle(); //mudar posteriormente para a rotação da arma
  }

  private shoot(engine: Engine): void {
    const mousePosition = engine.input.pointers.primary.lastWorldPos;

    if (!mousePosition) return;

    const direction = mousePosition.sub(this.pos);

    if (direction.magnitude === 0) return;

    this.weapon.shoot(engine, this.pos, direction.normalize());
  }
}
