import { Injectable } from '@angular/core';
import { Task } from './task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];
  private nextId = 1;

  constructor() {}

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(text: string): void {
    this.tasks.push({
      id: this.nextId++,
      text,
      done: false
    });
  }

  removeTask(index: number): void {
    this.tasks.splice(index, 1);
  }

  toggleTask(index: number): void {
    if (this.tasks[index]) {
      this.tasks[index].done = !this.tasks[index].done;
    }
  }
}
