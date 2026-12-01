import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "/"

class UserService{
    getUserBoard(){
        return axios.get(API_URL + 'user',{headers:authHeader()});
    }
    getPublicContent() {
    return axios.get('/api/get');
  }
}

export default new UserService();