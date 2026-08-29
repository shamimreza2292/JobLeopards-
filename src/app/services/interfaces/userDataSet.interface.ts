
export interface WorkExperienceInterface{
    id: any,
    companyName: string,
    designation: string,
    responsibilities: string,
    startDate: string,
    endDate: string,
    continuing: string
}

export interface ObjectiveInterface{
    name: string,
    email: string,
    phoneNumber: string,
    profileImage: string, 
    address: string,
    objective: string
}

export interface SkilInterface {
    id: any,
    skilName: string,
    confidentLavel: number
}


export interface ReferenceInterface {
    id: any,
    name: string,
    designation: string,
    organizationName: string,
}

export interface  PersonalDetailsInterface {
    fatherName: string,
    motherName: string,
    dateOfBirth: string,
    gender: string,
    nationality: string,
    religion: string,
    currentLocation: string,
    maritalStatus: string,
};

export interface EducationInterface {
    id: any,
    nameOfDegree: string,
    nameOfInstitute: string,
    passingYear: string
}


export interface CvDataSetInterface {
    basicInfo: ObjectiveInterface & PersonalDetailsInterface ,
    workExperience: WorkExperienceInterface,
    skils: SkilInterface[],
    educations: EducationInterface[],
    references: ReferenceInterface[]
}


