import { Component, EventEmitter, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { DataService } from 'src/app/services/data.service';
import { ImgurService } from 'src/app/services/imgur/imgur.service';
import { ModalComponent } from 'src/app/shared/modal/modal.component';
import {noWhitespaceValidator} from "../../validators/no-whitespace"
import { Country } from 'src/app/shared/countries-phonemunber/countries-phonenumber.interface';
import {Countries} from "src/app/shared/countries-phonemunber/countries-phonenumber"

@Component({
  selector: 'basic-information-form',
  templateUrl: './basic-information-form.component.html',
  styleUrls: ['./basic-information-form.component.scss']
})
export class BasicInformationFormComponent implements OnInit, OnDestroy {

  basicInformationForm: FormGroup; 

  basicInformationFormObj = {
    name: null,
    email: null,
    phoneNumber: null,
    profileImage: null,
    address: null,
  }

  @ViewChild('basicInformationForomModal', {static: false}) basicInformationForomModal: ModalComponent;
  selectedImageUrl: any;
  subscribs: Subscription[] = [];
  imgurformData: any;
  countries: Country[] = [];

  constructor(
    private fb: FormBuilder,
    private dataService: DataService,
    private imgurService: ImgurService,
  ) { }

  ngOnInit(): void {
    this.countries = Countries; 
    this.basicInformationForm = this.fb.group({
      name: [null, [Validators.required, noWhitespaceValidator()]],
      email: [null, [Validators.required, Validators.email]],
      countryCode: ['+880', Validators.required],
      phoneNumber: [null, [Validators.required]],
      profileImage: [null, [Validators.required]],
      address: ['', [Validators.required, noWhitespaceValidator(), Validators.maxLength(100)]]
    });
    this.subscription();
    this.updateMobileValidator();
  }

  ngOnDestroy(){
    this.subscribs.map((sub: Subscription)=>{
      sub.unsubscribe();
    })
  }


  subscription(){
    let onImgurPostSuccess$ = this.imgurService.onImgurPostSuccess$.subscribe((imgurData: any)=>{
      this.basicInformationFormObj.profileImage =  imgurData["data"].link;
      this.dataService.postPersonalInformation(this.basicInformationFormObj);
    });
    this.subscribs.push(onImgurPostSuccess$);

    this.basicInformationForm.get('countryCode')?.valueChanges.subscribe(() => {
      this.updateMobileValidator();
    });

  }
 

  submitBasicForm(form: NgForm){
    if(this.basicInformationForm.invalid){
      this.basicInformationForm.markAllAsTouched();
      return;
    } 
    this.basicInformationFormObj.name = form['name'];
    this.basicInformationFormObj.email = form['email'];
    this.basicInformationFormObj.phoneNumber = form['phoneNumber'];
    this.basicInformationFormObj.address = form['address'];
    this.basicInformationFormObj.phoneNumber =  this.getFullMobileNumber(); // form['address'];


    //this.dataService.postPersonalInformation(this.basicInformationFormObj);
    
    if(this.imgurformData){
      this.imgurService.uploadImageToImgur(this.imgurformData)
    }else{
      this.dataService.postPersonalInformation(this.basicInformationFormObj);
    }

    this.close();
  }



  openEditForm(basicInfoData){
    this.basicInformationForomModal.open();
    // this.dataService.getPersonalInformation();
    this.basicInformationForm.patchValue ({
            name: basicInfoData.data.name,  
            email: basicInfoData.data.email,
            countryCode: this.getCountryCode(basicInfoData.data.phoneNumber),
            phoneNumber: this.getphoneNumber(basicInfoData.data.phoneNumber), //basicInfoData.data.phoneNumber,
            profileImage: basicInfoData.data.profileImage,
            address: basicInfoData.data.address
          });
    this.selectedImageUrl = basicInfoData['data'].profileImage;
  }

  close(){
    this.basicInformationForomModal.close();
    this.resetForm();
    this.basicInformationForm.markAsUntouched();
  }


  getCountryCode(phoneNumber: string): string{
    let countryCode: string = phoneNumber.split("/")[0]
    console.log(countryCode);
    return countryCode;
  }
  getphoneNumber(phoneNumber: string): string{
    let countryCode: string = phoneNumber.split("/")[1];
    console.log(countryCode);
    return countryCode;
  }



  // onFileChange(event){
  //   this.basicInformationForm.patchValue ({
  //     profileImage: event.target.value
  //   })
  //   this.selectedImageUrl = event.target.value;
  //   console.log(this.selectedImageUrl);
    

  //   let formData = new FormData();
  //   const reader = new FileReader();
  //   reader.readAsArrayBuffer(event.target.files[0]);
  //   reader.onload = () => {
  //     const imageBolb = new Blob([reader.result], { type: event.target.files[0].type });
  //     console.log(imageBolb);
      
  //    // this.uploadImage(blob);

  //   formData.append("image", imageBolb);
  //   formData.append("type", "image")
  //   formData.append("title", "Simple upload")
  //   formData.append("description", "This is a simple image upload in Imgur");
  //   this.imgurformData = formData;
  //   console.log(this.imgurformData);
  //   };
  // }
  
  
  onFileChange(event){
    this.basicInformationForm.patchValue ({
      profileImage: event.target.value
    })
    // this.selectedImageUrl = event.target.value;
    console.log(this.selectedImageUrl);

     
    
    

    const file = event.target.files[0];
    let formData = new FormData();
    formData.append("image", file);
    console.log(formData);
    this.imgurformData = formData;


    const reader = new FileReader();

    reader.onload = (e: any) => {
      this.selectedImageUrl = e.target.result;
    };

    reader.readAsDataURL(file);
  }

  resetForm(){
    this.basicInformationForm.patchValue ({
      name: null,
      email: null,
      phoneNumber: null,
      profileImage: null,
      address: null
    })
  }



  // mobile validation 


  updateMobileValidator(): void {
    const countryCode = this.basicInformationForm.get('countryCode')?.value;
    console.log(countryCode);
    

    const country = this.countries.find(
      c => c.code === countryCode
    );

    if (!country) {
      return;
    }

    const mobileControl = this.basicInformationForm.get('phoneNumber');

    mobileControl?.setValidators([
      Validators.required,
      Validators.minLength(country.minLength),
      Validators.maxLength(country.maxLength),
      Validators.pattern(country.pattern)
    ]);

    mobileControl?.updateValueAndValidity();
  }

  
  
onCountryCodeChange(){
  this.updateMobileValidator();
  this.basicInformationForm.get("phoneNumber").markAsTouched();
}


  getFullMobileNumber(): string {
    const countryCode = this.basicInformationForm.get('countryCode')?.value;
    const mobileNumber = this.basicInformationForm.get('phoneNumber')?.value;

    return `${countryCode}/${mobileNumber}`;
  }


//   {
//     "status": 200,
//     "success": true,
//     "data": {
//         "id": "L8DIAlV",
//         "deletehash": "kMfB0bK7iei1jx5",
//         "account_id": null,
//         "account_url": null,
//         "ad_type": null,
//         "ad_url": null,
//         "title": "Simple upload",
//         "description": "This is a simple image upload in Imgur",
//         "name": "",
//         "type": "image/jpeg",
//         "width": 1707,
//         "height": 2560,
//         "size": 382479,
//         "views": 0,
//         "section": null,
//         "vote": null,
//         "bandwidth": 0,
//         "animated": false,
//         "favorite": false,
//         "in_gallery": false,
//         "in_most_viral": false,
//         "has_sound": false,
//         "is_ad": false,
//         "nsfw": null,
//         "link": "https://i.imgur.com/L8DIAlV.jpeg",
//         "tags": [],
//         "datetime": 1715181728,
//         "mp4": "",
//         "hls": ""
//     }
// }
  

}
