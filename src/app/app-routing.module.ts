import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TestSignalComponent } from './components/test-signal/test-signal.component';

const routes: Routes = [
  { path: 'test-signal', component: TestSignalComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
