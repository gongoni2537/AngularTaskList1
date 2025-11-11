import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from '../app/task';
import { TaskItemComponent } from '../app/task-item/task-item';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskItemComponent],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];
  newTask = '';
  filter: 'all' | 'active' | 'done' = 'all';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.refreshTasks();
  }

  addTask(): void {
    const value = this.newTask.trim();
    if (!value) return;

    this.taskService.addTask(value);
    this.newTask = '';
    this.refreshTasks();
  }

  onRemoveTask(index: number): void {
    this.taskService.removeTask(index);
    this.refreshTasks();
  }

  onToggleTask(index: number): void {
    this.taskService.toggleTask(index);
    this.refreshTasks();
  }

  setFilter(mode: 'all' | 'active' | 'done'): void {
    this.filter = mode;
  }

  get filteredTasks(): Task[] {
    if (this.filter === 'active') {
      return this.tasks.filter(t => !t.done);
    }
    if (this.filter === 'done') {
      return this.tasks.filter(t => t.done);
    }
    return this.tasks;
  }

  private refreshTasks(): void {
    this.tasks = this.taskService.getTasks();
  }
}
