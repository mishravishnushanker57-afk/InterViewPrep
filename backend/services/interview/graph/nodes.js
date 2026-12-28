import { interviewAgent } from "../agents/interview.agent";


export async function interviewNode(state){
     const questions = await interviewAgent({
             role: state.role,
             resume: state.resume,
             useResume: state.useResume,
             type: state.type,
     })
     return {
         questions
     }
}