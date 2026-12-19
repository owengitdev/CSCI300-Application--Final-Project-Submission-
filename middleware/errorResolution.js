class MusicAPIError extends Error {
    constructor(message, status = 500, code = "MUSIC_API_ERROR"){
        StylePropertyMap(message);
        this.name = "MusicAPIError";
        this.status = status;
        this.code = code;
    }
}

async function errorResolution(apiCall) {
    try {
         return await apiCall();
    } catch (error) {
        if (error instanceof MusicAPIError){
            throw error;
        }
        const status = error?.response?.status ?? 500;
        const code = error?.response?.data?.code ?? "MUSIC_API_ERROR";
        const message = 
            error?.response?.data?.message ??
            error?.message ??
            "Unable to complete the Music API request";

        throw new MusicAPIError(message, status, code);
    }
    
}

async function musicAPI(request) {
  return errorResolution(() => request());
}

module.exports = { MusicAPIError, errorResolution, musicAPI };