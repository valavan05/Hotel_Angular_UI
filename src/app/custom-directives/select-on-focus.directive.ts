import { Directive, HostListener } from '@angular/core';

@Directive({
    selector:'[appSeleconFocus]',
    standalone:true
})
export class appSelecOnFocusDirective
{
    constructor(){}
    @HostListener('focus', ['$event'])
    onFocus(event: FocusEvent) {
        const input = event.target as HTMLInputElement | null;
        if(input && input.value) {
            setTimeout(() => input.select(), 0);
        }
    }
}