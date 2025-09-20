import { sleep } from "@helpers/sleep";
import { environment } from "src/environments/environment.development";
import { GitHubIssue } from "../interfaces/github-issues.interface";

const BASE_URL = environment.baseUrl;
const GITHUB_TOKEN = environment.gitHubToken;

export const getIssues = async (): Promise<GitHubIssue[]> => {
    await sleep(1500);

    try {
        const response = await fetch(`${BASE_URL}/issues`, {
            headers: {
                Authorization: `Bearer ${GITHUB_TOKEN}`,
                "X-GitHub-Api-Version": "2022-11-28",
                Accept: "application/vnd.github+json"
            }
        });

        if (!response.ok) throw 'Failed to fetch issues';

        const issues: GitHubIssue[] = await response.json();

        return issues;

    } catch (error) {
        throw error;
    }
}