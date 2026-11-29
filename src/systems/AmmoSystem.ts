import { PISTOL_CONFIG } from "../config/WeaponConfig";
import { Scene, Timer } from "excalibur";

export class AmmoSystem {
  private readonly maxAmmo = PISTOL_CONFIG.magSize; //atualizar a lógica de recarga
  private ammo = this.maxAmmo;
  
  private shootCooldown = PISTOL_CONFIG.shootCooldown;
  private shootTimer: Timer;  
  private reloadAmmoTime = PISTOL_CONFIG.reloadAmmoTime;
  private reloadTimer: Timer;
  
  constructor( scene: Scene ) {
    this.shootTimer = new Timer({
      interval: this.shootCooldown,
      repeats: true,
      action: () => this.onReloadTick()
    });

    scene.add(this.shootTimer);

    this.reloadTimer = new Timer({
      interval: this.reloadAmmoTime,
      repeats: true,
      action: () => this.onReloadTick()
    });

    scene.add(this.reloadTimer);    
  }
  
  get currentAmmo(): number {
    return this.ammo;
  }
  
  consumeAmmo(): boolean | null {
    if (this.ammo <= 0) return null;

    this.ammo--;
    
    if(this.shootTimer.isRunning == false) this.shootTimer.start();
    
    const wasLastAmmo = this.ammo === 1;
    return wasLastAmmo;
  }

  reloadAmmo(wasLastAmmo: boolean){
    this.ammo = wasLastAmmo ? this.maxAmmo : Math.min(this.ammo + 1, this.maxAmmo);
    if(this.ammo === this.maxAmmo) this.shootTimer.stop() 
    else this.shootTimer.reset();
  }

  setCharging(isCharging: boolean){
    if(isCharging) this.shootTimer.pause()
    else if(this.ammo < this.maxAmmo) this.shootTimer.resume();
  }

  private onReloadTick() {
    this.ammo = Math.min(this.ammo + 1, this.maxAmmo);
    if (this.ammo >= this.maxAmmo) {
      this.shootTimer.stop();
    }
  }
}
