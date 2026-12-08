/*import {
  Actor,
  Scene,
  Keys,
  PointerButton,
  PointerEvent,
  vec,
  Rectangle, 
  Side, 
  Color,
  Collider,
  CollisionContact, 
  CollisionType,
  Engine, 
} from "excalibur";
import { Resources } from "../resources/resources";
import { VAMP_CONFIG } from "../config/VampireConfig";



export class Vampire extends Actor {
  constructor( scene: Scene ) {
    super({
      name: 'Player',
      pos: vec(0,0),
      width: VAMP_CONFIG.width,
      height: VAMP_CONFIG.height,
      // anchor: vec(0, 0), // Actors default center colliders and graphics with anchor (0.5, 0.5)
      collisionType: CollisionType.Active, // Collision Type Active means this participates in collisions read more https://excaliburjs.com/docs/collisiontypes
    });

    this.collider.useBoxCollider(
        VAMP_CONFIG.colliderWidth,
        VAMP_CONFIG.colliderHeight
      
    );

    
    this.graphics.add(
      new Rectangle({
        width: VAMP_CONFIG.width,
        height: VAMP_CONFIG.height,
        color: Color.White
      }),
      {
        offset: vec(0, 0)
      }
    );
    
  }


  override onPreUpdate(engine: Engine, elapsedMs: number): void {

  }
}*/
