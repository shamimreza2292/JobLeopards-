import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { HttpServiceService } from './http-service.service';
import { CvDataSetInterface } from './interfaces/userDataSet.interface';


@Injectable({
  providedIn: 'root'
})
export class DataService {

  contactMe$ = new Subject();
  oncontactMe = this.contactMe$.asObservable();
  skil$ = new Subject();
  onSkil = this.skil$.asObservable();

  getSkil$ = new Subject();
  onGetSkil = this.getSkil$.asObservable();

  deleteSkill$ = new Subject();
  onDeleteSkill = this.deleteSkill$.asObservable();

  // postWorkExperience$ = new Subject();
  // onPostWorkExperience = this.postWorkExperience$.asObservable();
  getWorkExperience$ = new Subject();
  ongetWorkExperience = this.getWorkExperience$.asObservable();
  deleteWorkexperience$ = new Subject();
  onDeleteWorkexperience = this.deleteWorkexperience$.asObservable();
  // postEducation$ = new Subject();
  // onEducationPost = this.postEducation$.asObservable();
  getEducation$ = new Subject();
  onGetEducation = this.getEducation$.asObservable();
  deleteEducation$ = new Subject();
  onDeleteEducation = this.deleteEducation$.asObservable();

  getReference$ = new Subject();
  onGetReference = this.getReference$.asObservable();
  deleteReference$ = new Subject();
  onDeleteReference = this.deleteReference$.asObservable();

  editCv$ = new Subject();
  onEditCv = this.editCv$.asObservable();
  downloadBtn$ = new Subject();
  onDownloadBtnSub = this.downloadBtn$.asObservable();

  isCvOnEditMode: boolean = false;

  cvDataSetForLoggedInUser: CvDataSetInterface ; // logged in user all data will be store inside this object
  getCVDataSub = new Subject();
  onGetCBData$ = this.getCVDataSub.asObservable();

  userData: any = [];
  personalInfo: any;
  skills: any;
  experiences: any;
  educations: any;
  references: any;

  constructor(private http: HttpServiceService,
   
  ) { }


  prepearCvData(){
    
  }

  onClickEidtCv(){
    this.isCvOnEditMode = !this.isCvOnEditMode;
    this.editCv$.next(this.isCvOnEditMode);
  }

onClickDownloadBtn(){
  this.downloadBtn$.next();
}


  getPersonalInformation(){
    this.http.get('personalInfo').subscribe((data)=>{
      if(!data) return;
      this.contactMe$.next(data);
    // this.userData.push({"personalinfo": data});
    this.personalInfo = data;

    },err=>{
      console.log(err);      
    });
  }

postPersonalInformation(contactMeInfo){
  this.http.post('personalInfo', contactMeInfo).subscribe(data=>{
    if(!data) return;
    this.contactMe$.next(data);
    this.personalInfo = data;
     
  }) 
}






postSkil(skilObj){
  this.http.post('skill', skilObj).subscribe(data=>{
    if(!data) return;
    this.skil$.next(data);
    this.getSkil();
    
  })
}

getSkil(){
  this.http.get('skill').subscribe(data=>{
    if(!data) return;
    this.getSkil$.next(data);
    // this.userData = Object.assign(this.userData, data);
    this.userData.push(data);
    this.skills = data;
  })
}


deleteSkill(skillid: number){
  this.http.delete(`skill/${skillid}`).subscribe(data=>{
    if(!data) return;
    // this.deleteSkill$.next(data);
    // this.skills = data;
    this.getSkil();
  })
}



postWorkExperience(skilObj){
  this.http.post('workingexperience', skilObj).subscribe(data=>{
    if(!data) return;
    // this.postWorkExperience$.next(data);
    this.getWorkExperience();
  })
}

getWorkExperience(){
  this.http.get('workingexperience').subscribe(data=>{
    this.getWorkExperience$.next(data);   
    // this.userData.push(data);
    this.experiences = data;

  });
}

deleteWorkExperiencebyid(experienceid){
  this.http.delete(`workingexperience/${experienceid}`).subscribe(data=>{
    if(!data) return;
    // this.deleteWorkexperience$.next(data);
    // this.getWorkExperience();
    this.getWorkExperience();
  })
}







postEducation(eduObj){
  this.http.post('educations', eduObj).subscribe(data=>{
    if(!data) return;
    // this.postEducation$.next(data);
    this.getEducation();
  })
}

getEducation(){
  this.http.get('educations').subscribe(data=>{
    this.getEducation$.next(data);    
    // this.userData.push(data);
    this.educations = data;
  });
}

deleteEducation(eduid: number){
  this.http.delete(`educations/${eduid}`).subscribe(data=>{
    if(!data) return;
    // this.deleteEducation$.next(data);
    this.getEducation();
  }) 
}

// reference

postReference(refObj){
  this.http.post('references', refObj).subscribe(data=>{
    if(!data) return;
    // this.postReference$.next(data);
    this.getReference();
  })
}
public getReference(): void {
  this.http.get('references').subscribe((data)=>{
    this.getReference$.next(data);   
    // this.userData.push(data);
    this.references = data;

  });
}

deleteReference(refrenceid){
  this.http.delete(`references/${refrenceid}`).subscribe(data=>{
    if(!data) return;
    // this.deleteReference$.next(data);
    this.getReference();
  })
}


getCVData(){
  // this.http.get('').subscribe((data: CvDataSetInterface)=>{
  //   this.getCVDataSub.next(data);   
  // this.cvDataSetForLoggedInUser = data;
  // });

}






}
