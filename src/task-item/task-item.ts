import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../app/task';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.css']
})
export class TaskItemComponent {
  @Input() task!: Task;
  @Input() index!: number;

  @Output() remove = new EventEmitter<number>();
  @Output() toggle = new EventEmitter<number>();

  deleteTask(): void {
    this.remove.emit(this.index);
  }

  toggleDone(): void {
    this.toggle.emit(this.index);
  }
}
