import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-dynamic',
  templateUrl: './dynamic.component.html',
  styleUrls: ['./dynamic.component.scss']
})
export class DynamicComponent implements OnInit {
 @ViewChild('onText') textRef ! : ElementRef
  constructor() { }

  ngOnInit(): void {
  }
  username : string = 'The dynamic data is added. and automatically remove and update.'
  borderStyle: string = 'solid';
  borderColor: string = '#000000';
  borderWidth: number = 3;
  borderRadius: number = 5;
  padding: number = 10;
  textColor: string = '#000000';
  fontSize: number = 16;
  bgColor :string = '#ffffff'
}
