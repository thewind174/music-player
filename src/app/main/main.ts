import { Component, Input } from "@angular/core";
import { MyArtists } from "../my-artists/my-artists";
import { ListMusic } from "../list-music/list-music"
@Component({
  imports: [MyArtists, ListMusic],
  selector: "app-main",
  styleUrl: "./main.css",
  templateUrl: "./main.html",
})

export class Main {
  @Input({ required: true }) selectedPage!: number;
}
