// Controla cuantos elementos de un listado se muestran: al principio INITIAL y,
// cada vez que se pulsa "Mostrar mas", STEP elementos mas. Se usa en las
// plantillas junto al pipe slice:
//   *ngFor="let item of items | slice:0:list.visible"
//   <button *ngIf="list.hasMore(items.length)" (click)="list.showMore()">
export class ProgressiveList {

  public static readonly INITIAL = 6;
  public static readonly STEP = 10;

  public visible: number = ProgressiveList.INITIAL;

  showMore(): void {
    this.visible += ProgressiveList.STEP;
  }

  reset(): void {
    this.visible = ProgressiveList.INITIAL;
  }

  hasMore( total: number ): boolean {
    return total > this.visible;
  }

}
