
function required(name, value){
    if(!value){
        throw new Error(`❌ Missing required environment variable: ${name}`);
    }
    return value;
}


export const ENV = {
    envName: process.env.ENV_NAME,
    trelloUser: process.env.TRELLO_EMAIL,
    trelloPassword: process.env.TRELLO_PASS,
    trelloApiKey: process.env.TRELLO_API_KEY,
    trelloApiToken: process.env.TRELLO_API_TOKEN,
    trelloApiUrl: process.env.TRELLO_API_URL,
}