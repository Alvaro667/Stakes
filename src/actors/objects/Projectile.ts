import {
  Actor,
  Vector,
  Color,
  CollisionType,
} from "excalibur";

import { PISTOL_CONFIG } from "../../config/WeaponConfig";

export class Projectile extends Actor {
  private direction: Vector;
  private speed = PISTOL_CONFIG.speed;

  constructor( position: Vector, direction: Vector ) {
    super({
      name: "Projectile",
      pos: position,
      width: PISTOL_CONFIG.width,
      height: PISTOL_CONFIG.height,
      color: Color.Yellow, //alterar para imagem? 
      collisionType: CollisionType.Passive,
    });

    this.direction = direction.normalize();
  }

  override onPreUpdate(): void {
    this.vel = this.direction.scale(this.speed);
  }
}
