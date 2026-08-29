import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { DataService } from 'src/app/services/data.service';
import { DateTimeService } from 'src/app/services/date-time.service';
import { ModalComponent } from 'src/app/shared/modal/modal.component';
import { noWhitespaceValidator } from 'src/app/validators/no-whitespace';

@Component({
  selector: 'work-experience-form',
  templateUrl: './work-experience-form.component.html',
  styleUrls: ['./work-experience-form.component.css']
})
export class WorkExperienceFormComponent implements OnInit {
  workExperienceForm: FormGroup;
  workExperienceObj = {
    experienceid: null,
    companyname: null,
    designation: null,
    responsibilities: null,
    startdate: null,
    enddate: null,
    continuing: null
  };
  subscribs: any[] = [];

  @ViewChild('workExperienceModal', {static: false}) workExperienceModal: ModalComponent;
  isCountinueWork: boolean = false;

  
  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private dateTimeService: DateTimeService
  ) { }

  ngOnInit(): void {
    this.workExperienceForm = this.fb.group({
      companyName: [null, [Validators.required, noWhitespaceValidator(), Validators.maxLength(60)]],
      designation: [null, [Validators.required, noWhitespaceValidator(), Validators.maxLength(60)]],
      responsibilities: [null, [Validators.required, noWhitespaceValidator(), Validators.maxLength(280)]],
      startDate: [null, [Validators.required]],
      endDate: [null],
      continuing: [null],
    });
    this.subscription();
  }
  ngOnDestroy(){
    this.subscribs.map((sub: Subscription)=>{
      sub.unsubscribe();
    })
  }

  onworkExperienceFormSubmit(form: NgForm){
    if(this.workExperienceForm.invalid){
      this.workExperienceForm.markAllAsTouched();
      return;
    } 
    this.workExperienceObj.companyname = form['companyName']
    if(form['continuing'] == true){
      this.workExperienceObj.continuing = form['continuing'];
      this.workExperienceObj.enddate = null;
    }else{
      this.workExperienceObj.enddate = form['endDate']
      this.workExperienceObj.continuing = false;
    }
    this.workExperienceObj.designation = form['designation']
    this.workExperienceObj.responsibilities = form['responsibilities']
    this.workExperienceObj.startdate = form['startDate']
    this.dataService.postWorkExperience(this.workExperienceObj);
    this.closeWorkExperienceModal();
  }

  subscription(){
   
 


  }

  openCreateForm(){
    this.workExperienceModal.open();
  } 

  openEditForm(workExperienceData){
    this.workExperienceModal.open();
    this.workExperienceObj.experienceid = workExperienceData.experienceid;
    this.workExperienceForm.patchValue ({
      companyName:  workExperienceData.companyname,
      designation:  workExperienceData.designation,
      responsibilities:  workExperienceData.responsibilities,
      startDate:  this.dateTimeService.formDateFormatYYMMDD(workExperienceData.startdate),
      endDate: workExperienceData.enddate ? this.dateTimeService.formDateFormatYYMMDD(workExperienceData.enddate) : null,
      continuing:  workExperienceData.continuing,
    });
     this.isCountinueWork = workExperienceData.continuing == 1 ? true : false;
  }

  closeWorkExperienceModal(){
    this.workExperienceModal.close();
    this.resetForm();
    this.workExperienceForm.markAsUntouched();

  }


  onContinueCheckBoxClick(event){
    this.isCountinueWork = event.target.checked ?  true : false;    
  }

  resetForm(){
    this.workExperienceObj.experienceid = null;
    this.isCountinueWork = false;
    this.workExperienceForm.patchValue ({
      companyName: null,
      designation: null,
      responsibilities: null,
      startDate: null,
      endDate:null,
      continuing: null
    })
  }


}
