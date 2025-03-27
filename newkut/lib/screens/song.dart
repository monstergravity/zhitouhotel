import 'dart:convert';
import 'package:newkut/api/my_api.dart';
import 'package:newkut/constants/constants.dart';
import 'package:newkut/json/songs_json.dart';
import 'package:newkut/models/model.dart';
import 'package:newkut/widget/theme_color.dart';
import 'package:flutter/material.dart';
import 'package:newkut/music_page/album_page.dart';
import 'package:page_transition/page_transition.dart';

class Song extends StatefulWidget {
  const Song({Key? key}) : super(key: key);

  @override
  State<Song> createState() => _SongState();
}

class _SongState extends State<Song> {
  var albums = <Album>[] as List;

  @override
  void initState() {
    _getAlbums();
    super.initState();
  }

  _getAlbums() {
    CallApi().getData('album-list').then((response) {
      var list = json.decode(utf8.decode(response.bodyBytes)) as List;
      albums = list.map((model) => Album.fromJson(model)).toList();
    });
  }

  int activeMenu1 = 0;
  int activeMenu2 = 2;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: black,
      appBar: AppBar(
        backgroundColor: black,
        elevation: 0,
        title: Padding(
          padding: const EdgeInsets.only(left: 10, right: 10),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: const [
              Text(
                "听音乐",
                style: TextStyle(
                    fontSize: 20, color: white, fontWeight: FontWeight.bold),
              ),
              Icon(Icons.list)
            ],
          ),
        ),
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Padding(
                    padding: const EdgeInsets.only(left: 30, top: 20),
                    child: Row(
                        children: List.generate(albums.length, (index) {
                      return Padding(
                        padding: const EdgeInsets.only(right: 25),
                        child: GestureDetector(
                          onTap: () {
                            setState(() {
                              activeMenu1 = index;
                            });
                          },
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                song_type_1[index],
                                style: TextStyle(
                                    fontSize: 15,
                                    color:
                                        activeMenu1 == index ? primary : grey,
                                    fontWeight: FontWeight.w600),
                              ),
                              const SizedBox(
                                height: 3,
                              ),
                              activeMenu1 == index
                                  ? Container(
                                      width: 10,
                                      height: 3,
                                      decoration: BoxDecoration(
                                          color: primary,
                                          borderRadius:
                                              BorderRadius.circular(5)),
                                    )
                                  : Container()
                            ],
                          ),
                        ),
                      );
                    })),
                  ),
                ),
                const SizedBox(
                  height: 20,
                ),
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Padding(
                    padding: const EdgeInsets.only(left: 30),
                    child: Row(
                      children: List.generate(albums.length, (index) {
                        return Padding(
                          padding: const EdgeInsets.only(right: 30),
                          child: GestureDetector(
                            onTap: () {
                              Navigator.push(
                                  context,
                                  PageTransition(
                                      alignment: Alignment.bottomCenter,
                                      child: AlbumPage(
                                        song: songs[index],
                                        key: UniqueKey(),
                                      ),
                                      type: PageTransitionType.scale));
                            },
                            child: Column(
                              children: [
                                Container(
                                  width: 180,
                                  height: 180,
                                  decoration: BoxDecoration(
                                      image: DecorationImage(
                                          image: NetworkImage(albums[index]
                                              .coverImage
                                              .toString()),
                                          fit: BoxFit.cover),
                                      color: primary,
                                      borderRadius: BorderRadius.circular(10)),
                                ),
                                SizedBox(
                                  height: 20,
                                ),
                                Text(
                                  albums[index].name.toString(),
                                  style: TextStyle(
                                      fontSize: 16,
                                      color: white,
                                      fontWeight: FontWeight.w600),
                                ),
                                SizedBox(
                                  height: 5,
                                ),
                                Container(
                                  width: 180,
                                  child: Text(
                                    albums[index].description.toString(),
                                    maxLines: 1,
                                    textAlign: TextAlign.center,
                                    style: TextStyle(
                                        fontSize: 12,
                                        color: white.withOpacity(0.8),
                                        fontWeight: FontWeight.w600),
                                  ),
                                )
                              ],
                            ),
                          ),
                        );
                      }),
                    ),
                  ),
                ),
              ],
            ),
            // SizedBox(
            //   height: 10,
            // ),
            // Column(
            //   crossAxisAlignment: CrossAxisAlignment.start,
            //   children: [
            //     SingleChildScrollView(
            //       scrollDirection: Axis.horizontal,
            //       child: Padding(
            //         padding: const EdgeInsets.only(left: 30, top: 20),
            //         child: Row(
            //             children: List.generate(song_type_2.length, (index) {
            //           return Padding(
            //             padding: const EdgeInsets.only(right: 25),
            //             child: GestureDetector(
            //               onTap: () {
            //                 setState(() {
            //                   activeMenu2 = index;
            //                 });
            //               },
            //               child: Column(
            //                 crossAxisAlignment: CrossAxisAlignment.start,
            //                 children: [
            //                   Text(
            //                     song_type_2[index],
            //                     style: TextStyle(
            //                         fontSize: 15,
            //                         color:
            //                             activeMenu2 == index ? primary : grey,
            //                         fontWeight: FontWeight.w600),
            //                   ),
            //                   SizedBox(
            //                     height: 3,
            //                   ),
            //                   activeMenu2 == index
            //                       ? Container(
            //                           width: 10,
            //                           height: 3,
            //                           decoration: BoxDecoration(
            //                               color: primary,
            //                               borderRadius:
            //                                   BorderRadius.circular(5)),
            //                         )
            //                       : Container()
            //                 ],
            //               ),
            //             ),
            //           );
            //         })),
            //       ),
            //     ),
            //     SizedBox(
            //       height: 20,
            //     ),
            //     SingleChildScrollView(
            //       scrollDirection: Axis.horizontal,
            //       child: Padding(
            //         padding: const EdgeInsets.only(left: 30),
            //         child: Row(
            //           children: List.generate(songs.length - 5, (index) {
            //             return Padding(
            //               padding: const EdgeInsets.only(right: 30),
            //               child: GestureDetector(
            //                 onTap: () {
            //                   Navigator.push(
            //                       context,
            //                       PageTransition(
            //                           alignment: Alignment.bottomCenter,
            //                           child: AlbumPage(
            //                             song: songs[index + 5],
            //                             key: UniqueKey(),
            //                           ),
            //                           type: PageTransitionType.scale));
            //                 },
            //                 child: Column(
            //                   children: [
            //                     Container(
            //                       width: 180,
            //                       height: 180,
            //                       decoration: BoxDecoration(
            //                           image: DecorationImage(
            //                               image: AssetImage(
            //                                   songs[index + 5]['img']),
            //                               fit: BoxFit.cover),
            //                           color: primary,
            //                           borderRadius:
            //                               BorderRadius.circular(10)),
            //                     ),
            //                     SizedBox(
            //                       height: 20,
            //                     ),
            //                     Text(
            //                       songs[index + 5]['title'],
            //                       style: TextStyle(
            //                           fontSize: 15,
            //                           color: white,
            //                           fontWeight: FontWeight.w600),
            //                     ),
            //                     SizedBox(
            //                       height: 5,
            //                     ),
            //                     Container(
            //                       width: 180,
            //                       child: Text(
            //                         songs[index + 5]['description'],
            //                         maxLines: 1,
            //                         textAlign: TextAlign.center,
            //                         style: TextStyle(
            //                             fontSize: 12,
            //                             color: grey,
            //                             fontWeight: FontWeight.w600),
            //                       ),
            //                     )
            //                   ],
            //                 ),
            //               ),
            //             );
            //           }),
            //         ),
            //       ),
            //     ),
            //   ],
            // ),
          ],
        ),
      ),
    );
  }
}
