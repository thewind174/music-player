import { Component, Input } from "@angular/core";
import { Artists } from "./artists/artists"
import { Albums } from "./albums/albums";
import { ARTIST } from "./data";
import { ALBUMS } from "./data_albums";


@Component({
  imports: [Artists, Albums],
  selector: "app-my-artists",
  styleUrls: ["./my-artists.css", "./artists/artists.css"],
  templateUrl: "./my-artists.html",
})
export class MyArtists {
  list: any;
  @Input({ required: true }) selectedPage?: number | undefined;

  setList() {
    if (this.selectedPage === 0) {
      this.list = ARTIST;
    } else if (this.selectedPage === 1) {
      this.list = ALBUMS;
    }
  }
}
