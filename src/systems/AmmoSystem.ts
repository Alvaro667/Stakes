import { PISTOL_CONFIG } from "../config/WeaponConfig";
import { Scene, Timer } from "excalibur";

export class AmmoSystem {
  private readonly maxCharges = PISTOL_CONFIG.maxCharges; //atualizar a lógica de recarga
  private charge: number;
  private reserve: number;

  private shootCooldown = PISTOL_CONFIG.shootCooldown;
  private shootTimer: Timer;
  private autoReloadTime = PISTOL_CONFIG.autoReloadTime;
  private autoReloadTimer: Timer;
  private quickReloadTime = PISTOL_CONFIG.quickReloadTime;
  private quickReloadTimer: Timer;

  constructor(scene: Scene, reserve: number) {
    this.reserve = reserve;

    this.shootTimer = new Timer({
      interval: this.shootCooldown,
      repeats: false,
    });

    scene.add(this.shootTimer);

    this.autoReloadTimer = new Timer({
      interval: this.autoReloadTime,
      repeats: true,
      action: () => this.reloadCharge()
    });

    scene.add(this.autoReloadTimer);

    this.quickReloadTimer = new Timer({
      interval: this.quickReloadTime,
      repeats: true,
      action: () => this.reloadCharge()
    });

    scene.add(this.quickReloadTimer);

    this.charge = Math.min(this.maxCharges, reserve);
  }

  get currentCharge(): number {
    return this.charge;
  }

  tryToAttack(): boolean {
    if (this.canAttack()) {
      this.charge--;
      this.reserve--;
      if (this.wasLastCharge()) this.tryToReload();
      else {
        this.shootTimer.start();
      }
      return true;
    } else return false;
  }

  private canAttack(): boolean {
    if (this.charge <= 0) return false;
    if (this.shootTimer.isRunning || this.autoReloadTimer.isRunning || this.quickReloadTimer.isRunning) return false;
    return true;
  }

  private wasLastCharge(): boolean {
    return this.charge === 0;
  }

  private tryToReload() {
    if (this.reserve > 0) {
      this.autoReloadTimer.start();
    } //else this.tryToChangeWeapon()
  }  
  
  tryToQuickReload() {
    if (this.reserve > 0) {
      this.quickReloadTimer.start();
    } //else this.tryToChangeWeapon()
  }

  private reloadCharge() {
    this.charge = Math.min(this.reserve, this.maxCharges);
    this.autoReloadTimer.stop();
    this.quickReloadTimer.stop();
  }
}
