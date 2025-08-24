import { PersonInfo } from './personInfo';

export class PeopleListResponse {
    PeopleList: PersonInfo[];
    IsSuccess: boolean;
    Message: string;
}