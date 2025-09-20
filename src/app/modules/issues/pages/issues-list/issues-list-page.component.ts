import { Component, inject } from '@angular/core';
import { LabelsSelectorComponent } from "../../components/labels-selector/labels-selector.component";
import { IssuesService } from '../../services/issues.service';
import { IssueItemComponent } from "../../components/issue-item/issue-item.component";
@Component({
  selector: 'app-issues-list-page',
  imports: [LabelsSelectorComponent, IssueItemComponent],
  templateUrl: './issues-list-page.component.html',
})
export class IssuesListPageComponent {
  issueService = inject(IssuesService);

  get labelsQuery() {
    return this.issueService.labelsQuery;
  }

  get issuesQuery() {
    return this.issueService.issuesQuery;
  }

}
