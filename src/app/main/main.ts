import { Component } from "@angular/core";
import { Artist } from "../artist/artist";
import { ARTIST } from "./data";
@Component({
  imports: [Artist],
  selector: "app-main",
  styleUrl: "./main.css",
  templateUrl: "./main.html",
})

export class Main {
  list_artist = ARTIST
}
