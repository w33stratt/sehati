import { Component, Input } from "@angular/core";
import { BaseEntity } from "@app/core/models/gen/baseEntity";
import { ILayananNote } from "@app/core/models/gen/iLayananNote";

@Component({
  selector: 'app-note-message',
  templateUrl: './note-message.component.html',
  styleUrl: './note-message.component.less'
})
export class NoteMessageComponent {
  @Input() message: BaseEntity<number> & ILayananNote<any, number, number>
}
