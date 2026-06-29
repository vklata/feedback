import { NgModule } from "@angular/core";

import { Routes, RouterModule } from "@angular/router";

import { FeedbackPageComponent } from "./feedback-page/feedback-page.component";


const routes: Routes = [
  {
    path: "",
    component: FeedbackPageComponent,
  },

  {
    path: "**",
    redirectTo: "",
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],

  exports: [RouterModule],
})
export class AppRoutingModule {}
