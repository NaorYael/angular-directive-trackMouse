import { Component } from '@angular/core';
import { TrackMouseDirective } from './directives/track-mouse.directive';

@Component({
  selector: 'app-root',
  imports: [TrackMouseDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
