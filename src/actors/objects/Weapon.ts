import { Engine, Scene, Vector } from "excalibur";
import { Projectile } from "./Projectile";
import { AmmoSystem } from "../../systems/AmmoSystem";

export class Weapon //adicionar estaca
{
  private ammoSystem: AmmoSystem;

  constructor( scene: Scene ){
    this.ammoSystem = new AmmoSystem( scene, 2000 ); 
  }


  get currentCharge(): number 
  {
    return this.ammoSystem.currentCharge;
  } 

  shoot(engine: Engine, position: Vector, direction: Vector): void 
  {
    if (!this.ammoSystem.tryToAttack()) return;

    const projectile = new Projectile( position, direction );

    engine.add(projectile);
  }

  quickReload(){
    this.ammoSystem.tryToQuickReload();
  }

  /*setCharging( isCharging: boolean ): void {
    this.ammoSystem.setCharging(isCharging);
  }*/
}
