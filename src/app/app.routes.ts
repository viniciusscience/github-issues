import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: 'issues',
    loadComponent: () => import('./modules/issues/pages/issues-list/issues-list-page.component').then(c => c.IssuesListPageComponent)
},
{
    path: 'issue/:number',
    loadComponent: () => import('./modules/issues/pages/issue/issue-page.component').then(c => c.IssuePageComponent)
},
{
    path: '**',
    redirectTo: 'issues'
}

];
