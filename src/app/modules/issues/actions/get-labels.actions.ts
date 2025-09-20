import { sleep } from "@helpers/sleep";
import { GithubLabel } from "../interfaces/github-label.interface";
import { environment } from "src/environments/environment.development";

const BASE_URL = environment.baseUrl;
const GITHUB_TOKEN = environment.gitHubToken;

export const getLabels = async (): Promise<GithubLabel[]> => {
    await sleep(1500);

    try {
        const response = await fetch(`${BASE_URL}/labels`, {
            headers: {
                Authorization: `Bearer ${GITHUB_TOKEN}`,
                "X-GitHub-Api-Version": "2022-11-28",
                Accept: "application/vnd.github+json"
            }
        });

        if (!response.ok) throw 'Failed to fetch labels';

        const labels: GithubLabel[] = await response.json();

        return labels;

    } catch (error) {
        throw error;
    }
}