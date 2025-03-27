import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:newkut/api/my_api.dart';
import 'package:newkut/models/model.dart';
import 'package:newkut/music_page/player.dart';
import 'package:page_transition/page_transition.dart';
import 'package:newkut/widget/theme_color.dart';
import '../json/songs_json.dart';

class Allalbum extends StatefulWidget {
  // final dynamic song;
  // const Allalbum({required Key key, required this.song}) : super(key: key);

  @override
  _AllalbumState createState() => _AllalbumState();
}

class _AllalbumState extends State<Allalbum> {
  var albums = <Album>[] as List;

  @override
  void initState() {
    _getAlbums();
    super.initState();
  }

  _getAlbums() {
    CallApi().getData('ablum-list').then((response) {
      var list = json.decode(utf8.decode(response)) as List;
      albums = list.map<Album>((json) => Album.fromJson(json)).toList();
    });
  }

  @override
  Widget build(BuildContext context) {
    var size = MediaQuery.of(context).size;
    return Scaffold(
      backgroundColor: black,
      body: SingleChildScrollView(
        child: SafeArea(
          child: Stack(
            children: [
              Column(
                children: [
                  const SizedBox(
                    height: 30,
                  ),
                  Padding(
                    padding:
                        const EdgeInsets.only(left: 30, right: 30, top: 20),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text('albums.map',
                            style: const TextStyle(
                                fontSize: 18,
                                fontWeight: FontWeight.bold,
                                color: white)),
                        Container(
                          decoration: BoxDecoration(
                              color: primary,
                              borderRadius: BorderRadius.circular(5)),
                          child: const Padding(
                            padding: EdgeInsets.only(
                                left: 12, right: 12, top: 8, bottom: 8),
                            child: Text(
                              "订阅",
                              style: TextStyle(
                                color: white,
                                fontSize: 14.0,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        )
                      ],
                    ),
                  ),
                  const SizedBox(
                    height: 20,
                  ),
                  Column(
                      children: List.generate(albums.length, (index) {
                    return Padding(
                      padding: const EdgeInsets.only(
                          left: 30, right: 30, bottom: 10),
                      child: GestureDetector(
                        onTap: () {
                          // Navigator.push(
                          //     context,
                          //     PageTransition(
                          //         alignment: Alignment.bottomCenter,
                          //         child: Player(
                          //             title: albums['songs'][index]
                          //                 .title,
                          //             // color: widget.song['songs'][index]['color'],
                          //             description: widget.song['songs'][index]
                          //                 ['description'],
                          //             img: widget.song['songs'][index]['img'],
                          //             songUrl: widget.song['songs'][index]
                          //                 ['song_url'],
                          //             // duration: widget.song['songs'][index]
                          //             //     ['duration'],
                          //             key: UniqueKey()),
                          //         type: PageTransitionType.scale));
                        },
                        child: Row(
                          children: [
                            SizedBox(
                              width: (size.width - 60) * 0.77,
                              child: Text(
                                // "${index + 1}  " +
                                songs[index].name,
                                style: const TextStyle(color: white),
                              ),
                            ),
                            SizedBox(
                              width: (size.width - 60) * 0.23,
                              height: 50,
                              child: Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(
                                    songs[index].name,
                                    style: const TextStyle(
                                        color: grey, fontSize: 14),
                                  ),
                                  Container(
                                    width: 30,
                                    height: 30,
                                    decoration: const BoxDecoration(
                                      shape: BoxShape.circle,
                                      color: primary,
                                    ),
                                    child: const Center(
                                        child: Icon(
                                      Icons.play_arrow,
                                      color: white,
                                      size: 16,
                                    )),
                                  )
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  }))
                ],
              ),
              SafeArea(
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    IconButton(
                        icon: const Icon(
                          Icons.arrow_back_ios,
                          color: white,
                        ),
                        onPressed: () {
                          Navigator.pop(context);
                        }),
                    IconButton(
                        icon: const Icon(
                          Icons.more_vert,
                          color: white,
                        ),
                        onPressed: () {
                          Navigator.pop(context);
                        })
                  ],
                ),
              )
            ],
          ),
        ),
      ),
    );
  }

  // Widget getBody() {
  //   var size = MediaQuery.of(context).size;
  //   List songAlbums = widget.song['songs'];
  //   return SingleChildScrollView(
  //     child: SafeArea(
  //       child: Stack(
  //         children: [
  //           Column(
  //             children: [
  //               SizedBox(
  //                 height: 30,
  //               ),
  //               Padding(
  //                 padding: const EdgeInsets.only(left: 30, right: 30, top: 20),
  //                 child: Row(
  //                   mainAxisAlignment: MainAxisAlignment.spaceBetween,
  //                   children: [
  //                     Text(widget.song['title'],
  //                         style: TextStyle(
  //                             fontSize: 18,
  //                             fontWeight: FontWeight.bold,
  //                             color: white)),
  //                     Container(
  //                       decoration: BoxDecoration(
  //                           color: primary,
  //                           borderRadius: BorderRadius.circular(5)),
  //                       child: Padding(
  //                         padding: const EdgeInsets.only(
  //                             left: 12, right: 12, top: 8, bottom: 8),
  //                         child: Text(
  //                           "订阅",
  //                           style: TextStyle(
  //                             color: white,
  //                             fontSize: 14.0,
  //                             fontWeight: FontWeight.w600,
  //                           ),
  //                         ),
  //                       ),
  //                     )
  //                   ],
  //                 ),
  //               ),
  //               SizedBox(
  //                 height: 20,
  //               ),
  //               Column(
  //                   children: List.generate(songAlbums.length, (index) {
  //                 return Padding(
  //                   padding:
  //                       const EdgeInsets.only(left: 30, right: 30, bottom: 10),
  //                   child: GestureDetector(
  //                     onTap: () {
  //                       Navigator.push(
  //                           context,
  //                           PageTransition(
  //                               alignment: Alignment.bottomCenter,
  //                               child: Player(
  //                                   title: widget.song['songs'][index]['title'],
  //                                   // color: widget.song['songs'][index]['color'],
  //                                   description: widget.song['songs'][index]
  //                                       ['description'],
  //                                   img: widget.song['songs'][index]['img'],
  //                                   songUrl: widget.song['songs'][index]
  //                                       ['song_url'],
  //                                   // duration: widget.song['songs'][index]
  //                                   //     ['duration'],
  //                                   key: UniqueKey()),
  //                               type: PageTransitionType.scale));
  //                     },
  //                     child: Row(
  //                       children: [
  //                         Container(
  //                           width: (size.width - 60) * 0.77,
  //                           child: Text(
  //                             "${index + 1}  " + songAlbums[index]['title'],
  //                             style: TextStyle(color: white),
  //                           ),
  //                         ),
  //                         Container(
  //                           width: (size.width - 60) * 0.23,
  //                           height: 50,
  //                           child: Row(
  //                             mainAxisAlignment: MainAxisAlignment.spaceBetween,
  //                             children: [
  //                               Text(
  //                                 songAlbums[index]['duration'],
  //                                 style: TextStyle(color: grey, fontSize: 14),
  //                               ),
  //                               Container(
  //                                 width: 30,
  //                                 height: 30,
  //                                 decoration: BoxDecoration(
  //                                   shape: BoxShape.circle,
  //                                   color: primary,
  //                                 ),
  //                                 child: Center(
  //                                     child: Icon(
  //                                   Icons.play_arrow,
  //                                   color: white,
  //                                   size: 16,
  //                                 )),
  //                               )
  //                             ],
  //                           ),
  //                         ),
  //                       ],
  //                     ),
  //                   ),
  //                 );
  //               }))
  //             ],
  //           ),
  //           SafeArea(
  //             child: Row(
  //               mainAxisAlignment: MainAxisAlignment.spaceBetween,
  //               children: [
  //                 IconButton(
  //                     icon: Icon(
  //                       Icons.arrow_back_ios,
  //                       color: white,
  //                     ),
  //                     onPressed: () {
  //                       Navigator.pop(context);
  //                     }),
  //                 IconButton(
  //                     icon: Icon(
  //                       Icons.more_vert,
  //                       color: white,
  //                     ),
  //                     onPressed: () {
  //                       Navigator.pop(context);
  //                     })
  //               ],
  //             ),
  //           )
  //         ],
  //       ),
  //     ),
  //   );
  // }
}
