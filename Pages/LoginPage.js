exports.LoginPage= 
class LoginPage{
    constructor(page){

        this.page = page;
        this.LoginLink = '#login2';
        this.usernamefield='#loginusername';
        this.userpassword ='#loginpassword';
        this.loginButton ='//button[normalize-space()="Log in"]';

    }

    async gotologin_page(){
        await this.page.goto('https://demoblaze.com/index.html');
    }

    async login(username, password){
        await this.page.locator(this.LoginLink).click();
        await this.page.locator(this.usernamefield).fill(username);
        await this.page.locator(this.userpassword).fill(password);
        await this.page.locator(this.loginButton).click();

    }
}