import { Component } from "@angular/core";
import { Artist } from "../artist/artist";

@Component({
  imports: [Artist],
  selector: "app-main",
  styleUrl: "./main.css",
  templateUrl: "./main.html",
})
export class Main { }
