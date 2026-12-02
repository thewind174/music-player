import { Component } from "@angular/core";
import { Artists } from "./artists/artists"
import { ARTIST } from "./data";


@Component({
  imports: [Artists],
  selector: "app-my-artists",
  styleUrls: ["./my-artists.css", "./artists/artists.css"],
  templateUrl: "./my-artists.html",
})
export class MyArtists {
  list_artists = ARTIST
}
