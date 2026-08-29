import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { DownloadComponent } from 'src/app/common/download/download.component';
import { AuthService } from 'src/app/services/auth/auth.service';
import { DataService } from 'src/app/services/data.service';
import { DateTimeService } from 'src/app/services/date-time.service';
import { ModalComponent } from 'src/app/shared/modal/modal.component';
import { ModalService } from 'src/app/shared/modal/modal.service';
import { BasicInformationFormComponent } from 'src/app/user-input-forms/basic-information-form/basic-information-form.component';
import { EducationFormComponent } from 'src/app/user-input-forms/education-form/education-form.component';
import { ObjectiveFormComponent } from 'src/app/user-input-forms/objective-form/objective-form.component';
import { PersonalDetailsComponent } from 'src/app/user-input-forms/personal-details/personal-details.component';
import { ReferenceFormComponent } from 'src/app/user-input-forms/reference-form/reference-form.component';
import { SkillsFormComponent } from 'src/app/user-input-forms/skills-form/skills-form.component';
import { WorkExperienceFormComponent } from 'src/app/user-input-forms/work-experience-form/work-experience-form.component';
import { DeletionConfirmationComponent } from 'src/app/shared/deletion-confirmation/deletion-confirmation.component';
import { Tablename } from 'src/app/shared/enum';
import { DeleteSingleItem } from 'src/app/services/interfaces/common.interfaces';



@Component({
  selector: 'app-cv-design1',
  templateUrl: './cv-design1.component.html',
  styleUrls: ['./cv-design1.component.scss']
})
export class CvDesign1Component implements OnInit, OnDestroy {
  // isLoginFormOpen: boolean = false
  isLoggedIn: boolean = false;
  subscribes = [];

@ViewChild('basicInformationFormModal', {static: false}) basicInformationFormModal: BasicInformationFormComponent;
@ViewChild('objectiveFormModal', {static: false}) objectiveFormModal: ObjectiveFormComponent;
@ViewChild('workExperienceModal', {static: false}) workExperienceModal: WorkExperienceFormComponent;
@ViewChild('personalDetailsFormModal', {static: false}) personalDetailsFormModal: PersonalDetailsComponent;
@ViewChild('skillFormModal', {static: false}) skillFormModal: SkillsFormComponent;
@ViewChild('educationFormModal', {static: false}) educationFormModal:  EducationFormComponent;
@ViewChild('referenceFormModal', {static: false}) referenceFormModal:  ReferenceFormComponent;
@ViewChild('deletionConfirmationModal', {static: false}) deletionConfirmationModal:  DeletionConfirmationComponent;


  basicInformations = [];
  basicInfoData: any = {};
  workExperienceData: any;
  skilsData: any;
  educations: any;
  references: any = null;
  isCvOnEditMode: boolean = false;
  deletingItem: DeleteSingleItem = null;

  constructor(
    private modalService: ModalService,
    private authService: AuthService,
    private dataService: DataService,
    public dateTimeService: DateTimeService
  ) { }

  ngOnInit(): void {
    this.subscribe();
    console.log(this.dataService.userData);

  
  
    this.basicInfoData = this.dataService.personalInfo;    
    this.skilsData = this.dataService.skills?.data;
    this.workExperienceData = this.dataService.experiences?.data;    
    this.educations = this.dataService.educations?.data;    
    this.references = this.dataService.references?.data;    





  }

  ngOnDestroy(){
    this.dataService.isCvOnEditMode = false;
    this.unSubscribe();
  }

  subscribe(){
    let onloggedIn = this.authService.onloggedIn.subscribe(data=>{
      // this.isLoggedIn = true;
    });
    this.subscribes.push(onloggedIn);
    let onlogout = this.authService.onlogout.subscribe(data=>{
      // this.isLoggedIn = false;
      this.isCvOnEditMode = false;
      this.dataService.isCvOnEditMode = false;

      this.resetLoginData();
    });
    this.subscribes.push(onlogout);

    let onClickEidtCv = this.dataService.onEditCv.subscribe((data: boolean)=>{
      this.isCvOnEditMode = data;
    })
    this.subscribes.push(onClickEidtCv);
    let onDownloadBtnSub = this.dataService.onDownloadBtnSub.subscribe((data: boolean)=>{
      this.isCvOnEditMode = false;
      this.dataService.isCvOnEditMode = false;
    })
    this.subscribes.push(onDownloadBtnSub);


    let oncontactMe =  this.dataService.oncontactMe.subscribe((basicInfoData)=>{
      this.basicInfoData = basicInfoData;
    });
    this.subscribes.push(oncontactMe);

    let ongetWorkExperience = this.dataService.ongetWorkExperience.subscribe((exData)=>{
      if(exData){
        this.workExperienceData = exData['data'];
      }
      this.deletionConfirmationModal.closeConfirmationModal();
    });
    this.subscribes.push(ongetWorkExperience);

    // let onDeleteWorkexperience = this.dataService.onDeleteWorkexperience.subscribe((exData)=>{
    //   if(exData){
    //     this.workExperienceData = exData['data'];
    //   }
    //   this.deletionConfirmationModal.closeConfirmationModal();
    // });
    // this.subscribes.push(onDeleteWorkexperience);
    
    





    let ongetSkil = this.dataService.onGetSkil.subscribe(skillData=>{
      this.skilsData = skillData['data'];
      this.deletionConfirmationModal.closeConfirmationModal();
    });
    this.subscribes.push(ongetSkil);

    // let onDeleteSkill = this.dataService.onDeleteSkill.subscribe(skillData=>{
    //   this.skilsData = skillData['data'];
    // });
    // this.subscribes.push(onDeleteSkill);




    let onGetEducation = this.dataService.onGetEducation.subscribe(data=>{
      if(!data) return; 
      this.educations = data['data'];
      this.deletionConfirmationModal.closeConfirmationModal();
    });
    this.subscribes.push(onGetEducation);
    
    // let onDeleteEducation = this.dataService.onDeleteEducation.subscribe(data=>{
    //   if(!data) return; 
    //   this.educations = data['data'];
    //   this.deletionConfirmationModal.closeConfirmationModal();

    // });
    // this.subscribes.push(onDeleteEducation);



    let onGetReference = this.dataService.onGetReference.subscribe(data=>{
      if(!data) return; 
      this.references = data['data'];
      this.deletionConfirmationModal.closeConfirmationModal();
    });
    this.subscribes.push(onGetReference);
    
    // let onDeleteReference = this.dataService.onDeleteReference.subscribe((referenceData)=>{
    //   if(referenceData){
    //     this.references = referenceData['data'];
    //   }
    //   this.deletionConfirmationModal.closeConfirmationModal();
    // });
    // this.subscribes.push(onDeleteReference);





    let onGetCBData = this.dataService.onGetCBData$.subscribe(data=>{
      console.log(data);
    })
    this.subscribes.push(onGetCBData);

  }

  unSubscribe(){
    this.subscribes.map((sub: Subscription)=>{
      sub.unsubscribe();
    })
  }

  openBasicInformationForm(basicInfoData){
    this.basicInformationFormModal.openEditForm(basicInfoData)
  }

  resetLoginData(){
    this.basicInfoData = null;
    this.workExperienceData = null;
    this.skilsData = null;
  }



  // objective create or edit
  onObjectiveCreateOrEdit(){
    this.objectiveFormModal.open();
  }

  // workExperienceModal create or edit

  onworkExperienceEdit(experienceData){
    this.workExperienceModal.openEditForm(experienceData);
  }
  onworkExperienceCreate(){
    this.workExperienceModal.openCreateForm();
  }

  // peronal details form

  openPersonalDetailsForm(){
    this.personalDetailsFormModal.open();
  }

  // skill form
  onSkillCreate(){
    this.skillFormModal.openCreateSkillform();
  }
  onSkillEdit(skillData){
    this.skillFormModal.openEditSkilform(skillData);
  }


  // education form
  onCreateEducation(){
    this.educationFormModal.openCreateEducationForm();
  }
  onEditEducation(education){
    this.educationFormModal.openEditEducationForm(education);
  }


// reference form
  onCreateReference(){
    this.referenceFormModal.openCreateReferenceForm();
  }
  onEditReference(refData){
    this.referenceFormModal.openEditReferenceForm(refData);
  }
 

  // delete functionalities
  onDeleteExperience(experienceid: number){
    this.deletingItem = {
     tablename: Tablename.Workingexperience,
     id: experienceid
    }
    this.deletionConfirmationModal.openConfirmationModal();
  }

  onDeleteReference(refrenceid: number){
    this.deletingItem = {
        tablename: Tablename.References,
        id: refrenceid
    }
    this.deletionConfirmationModal.openConfirmationModal();
  }
  
  onDeleteSkill(skillid: number){
    this.deletingItem = {
        tablename: Tablename.Skill,
        id: skillid
    }
    this.deletionConfirmationModal.openConfirmationModal();
  }
 
  onDeleteEducation(eduid: number){
    this.deletingItem = {
        tablename: Tablename.Educations,
        id: eduid
    }
    this.deletionConfirmationModal.openConfirmationModal();
  }




  onConfirmDeletion(deletitem: DeleteSingleItem){
    if(deletitem.tablename == Tablename.Workingexperience){
      this.dataService.deleteWorkExperiencebyid(deletitem.id);
    }else if(deletitem.tablename == Tablename.References){      
      this.dataService.deleteReference(deletitem.id);
    }else if(deletitem.tablename == Tablename.Skill){      
      this.dataService.deleteSkill(deletitem.id);
    }else if(deletitem.tablename == Tablename.Educations){      
      this.dataService.deleteEducation(deletitem.id);
    }


  }
  



  onCloseConfirmationModal(){
    this.deletingItem = null;
  }



  organizePhoneNumber(phoneNumber: string){
    let countryCode: string[] = phoneNumber.split("/");
    console.log(countryCode);
    return `${countryCode[0]}${countryCode[1]}`;
  }




}
