import {
  Actor,
  Rectangle,
  Color,
  CollisionType,
  vec
} from "excalibur";

import { WEAPON_CONFIG, PISTOL_CONFIG } from "../config/WeaponConfig";
import { Z }  from "../config/WorldConfig";

export class AmmoIndicator extends Actor {
  private bar = new Rectangle({ height: WEAPON_CONFIG.hudHeight, width: WEAPON_CONFIG.hudWidth, color: Color.Yellow });
  private widthPerAmmo = WEAPON_CONFIG.hudWidth / PISTOL_CONFIG.maxCharges;

  constructor() {
    super({
      name: "AmmoIndicator",
      collisionType: CollisionType.PreventCollision,
      z: Z.hud
    });

    this.graphics.use(
      this.bar, { offset: vec(0, 20)}
    );

    // this.graphics.anchor = vec(0, 0); //fica com origem a esquerda? eu acho

    this.updateAmmo(PISTOL_CONFIG.maxCharges);
  }

  updateAmmo(currentCharge: number): void {
    this.bar.width = currentCharge * this.widthPerAmmo;
  }
}