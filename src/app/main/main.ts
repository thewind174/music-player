import { Component } from "@angular/core";
import { MyArtists } from "../my-artists/my-artists";
@Component({
  imports: [MyArtists],
  selector: "app-main",
  styleUrl: "./main.css",
  templateUrl: "./main.html",
})

export class Main {
}
