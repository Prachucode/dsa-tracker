// transform the api model as per our requirements

export const cfnormalizer = (submission, userId) => {
    const problem = submission.problem
// read api docs to be able to write this part of code
    return{
        user: userId,

        platform: "Codeforces",

        problemId: problem.contestId + "-" + problem.index,
        
        title: problem.name,

        difficulty: problem.rating ? (problem.rating <= 1200 ? "Easy" : problem.rating <= 1800 ? "Medium" : "Hard") : "Unknown",

        topic: problem.tags,

        status: "Solved",

        createdAt: new Date(submission.creationTimeSeconds * 1000) // convert to milliseconds
    }
}