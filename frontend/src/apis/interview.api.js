import api from "../utils/axios";

export const startInterview = async (data) => {
    const response = await api.post("/api/interview/start", data);
    return response.data;
};

export const submitInterviewAnswer = async (data) => {
    const response = await api.post("/api/interview/submit", data);
    return response.data;
};

export const getInterview = async (interviewId) => {
    const response = await api.get(`/api/interview/${interviewId}`);
    return response.data;
};

export const getInterviewHistory = async () => {
    const response = await api.get("/api/interview/history");
    return response.data;
};
