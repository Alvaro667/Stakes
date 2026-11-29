import { Engine, Scene, Vector } from "excalibur";
import { Projectile } from "./Projectile";
import { AmmoSystem } from "../../systems/AmmoSystem";

export class Weapon //adicionar estaca
{
  private ammoSystem: AmmoSystem;

  constructor( scene: Scene ){
    this.ammoSystem = new AmmoSystem( scene ); //cena?
  }


  get currentAmmo(): number 
  {
    return this.ammoSystem.currentAmmo;
  } 

  shoot(engine: Engine, position: Vector, direction: Vector): void 
  {
    const wasLastAmmo = this.ammoSystem.consumeAmmo();

    if (wasLastAmmo === null) return;

    const projectile = new Projectile( position, direction );

    engine.add(projectile);
  }

  setCharging( isCharging: boolean ): void {
    this.ammoSystem.setCharging(isCharging);
  }
}
