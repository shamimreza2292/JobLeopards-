import { Component, OnInit, ViewChild, Output, EventEmitter, Input } from '@angular/core';
import { ModalComponent } from '../modal/modal.component';

@Component({
  selector: 'deletion-confirmation',
  templateUrl: './deletion-confirmation.component.html',
  styleUrls: ['./deletion-confirmation.component.css']
})
export class DeletionConfirmationComponent implements OnInit {
  deletingItemData: any;

  @Input("deletingItem") 
  set deletingItem(data: any){
    console.log(data);
    
    this.deletingItemData = data;
  } 

  @Output() onConfirmDeletion: any = new EventEmitter<string>(); 
  @Output() onCloseConfirmationModal: any = new EventEmitter<string>(); 

  @ViewChild('confirmationModal', {static: false}) confirmationModal: ModalComponent;
  constructor() { }

  ngOnInit(): void {
  }


  openConfirmationModal(){
    this.confirmationModal.open();
  }

  closeConfirmationModal(){
    this.confirmationModal.close();
    this.onCloseConfirmationModal.emit();
  }

  onCnfirmed(){
    console.log(this.deletingItemData);
    
    this.onConfirmDeletion.emit(this.deletingItemData);

  }

}
