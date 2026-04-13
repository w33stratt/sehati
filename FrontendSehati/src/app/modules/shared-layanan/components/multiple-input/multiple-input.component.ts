import { Component, Input, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-multiple-input',
    styleUrls: ['./multiple-input.component.less'],
    templateUrl: './multiple-input.component.html',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => MultipleInputComponent),
            multi: true,
        },
    ],
})
export class MultipleInputComponent implements ControlValueAccessor {
    @Input() placeholder?: string;
    @Input() id: string;

    controls = [{ value: '' }];

    onChange = (value: any[]) => { };
    onTouched = () => { };

    writeValue(values: any[]): void {
        if (Array.isArray(values)) {
            this.controls = values.map(value => ({ value }));
        } else {
            this.controls = [{ value: '' }];
        }
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState?(isDisabled: boolean): void {
    }

    addField(): void {
        this.controls.push({ value: '' });
        this.onChange(this.controls.map(control => control.value));
    }

    removeField(index: number): void {
        this.controls.splice(index, 1);
        this.onChange(this.controls.map(control => control.value));
    }

    updateControlValues(): void {
        const values = this.controls.map(control => control.value);
        this.onChange(values);
    }
}
