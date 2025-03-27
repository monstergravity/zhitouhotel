import 'dart:convert';

import 'package:newkut/api/my_api.dart';
import 'package:newkut/constants/constants.dart';
import 'package:newkut/models/model.dart';
import 'package:newkut/widget/theme_color.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:newkut/music_page/player.dart';
import 'package:page_transition/page_transition.dart';
import '../json/songs_json.dart';

class Diary extends StatefulWidget {
  const Diary({Key? key}) : super(key: key);

  @override
  State<Diary> createState() => _DiaryState();
}

class _DiaryState extends State<Diary> {
  var courses = <Course>[] as List;
  int activeMenu1 = 0;
  int activeMenu2 = 2;

//强制屏幕竖屏
  @override
  void initState() {
    _getCourses();
    super.initState();
    SystemChrome.setPreferredOrientations(
        [DeviceOrientation.portraitUp, DeviceOrientation.portraitDown]);
  }

  _getCourses() {
    CallApi().getData(AppConstants.COURSE_URI).then((response) {
      var list = json.decode(utf8.decode(response.bodyBytes)) as List;
      courses = list.map((model) => Course.fromJson(model)).toList();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: black,
      resizeToAvoidBottomInset: false,
      appBar: AppBar(
        backgroundColor: black,
        elevation: 0,
        title: Padding(
          padding: const EdgeInsets.only(left: 10, right: 10),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: const [
              Text(
                AppConstants.APP_NAME,
                style: TextStyle(
                    fontSize: 20, color: white, fontWeight: FontWeight.bold),
              ),
              // Icon(Icons.list)
            ],
          ),
        ),
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Column(
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                SingleChildScrollView(
                  child: Column(
                    children: [
                      // Container(
                      //   width: MediaQuery.of(context).size.width * 0.85,
                      //   height: MediaQuery.of(context).size.height * 0.2369,
                      //   decoration: BoxDecoration(
                      //     gradient: LinearGradient(
                      //       colors: [
                      //         primary.withOpacity(1),
                      //         primarylight.withOpacity(0.9),
                      //       ],
                      //       begin: Alignment.bottomLeft,
                      //       end: Alignment.centerRight,
                      //     ),
                      //     color: primary,
                      //     borderRadius: const BorderRadius.only(
                      //       topLeft: Radius.circular(10),
                      //       bottomLeft: Radius.circular(10),
                      //       bottomRight: Radius.circular(10),
                      //       topRight: Radius.circular(80),
                      //     ),
                      //     boxShadow: [
                      //       BoxShadow(
                      //         offset: const Offset(10, 10),
                      //         blurRadius: 20,
                      //         color: primarylight.withOpacity(0.2),
                      //       ),
                      //     ],
                      //   ),
                      //   child: Container(
                      //     padding: const EdgeInsets.only(
                      //         left: 20, top: 25, right: 20),
                      //     child: Column(
                      //       crossAxisAlignment: CrossAxisAlignment.start,
                      //       children: [
                      //         Bigtext(
                      //           text: "冥想日记 Daily Diary",
                      //           color: white,
                      //         ),
                      //         const SizedBox(
                      //           height: 5,
                      //         ),
                      //         SmallText(
                      //           text: "一种慢生活方式",
                      //           color: white,
                      //           size: 18,
                      //         ),
                      //         const SizedBox(
                      //           height: 35,
                      //         ),
                      //         Column(
                      //           crossAxisAlignment: CrossAxisAlignment.start,
                      //           children: [
                      //             SmallText(
                      //               text: "冥想基础课-什么是冥想？",
                      //               color: white,
                      //               size: 16,
                      //             ),
                      //             InkWell(
                      //               onTap: () {
                      //                 Navigator.push(
                      //                     context,
                      //                     PageTransition(
                      //                         alignment:
                      //                             Alignment.bottomCenter,
                      //                         child: Player(
                      //                           title: "什么是冥想",
                      //                           // color: primary,
                      //                           description: '冥想的好处和如何快速冥想',
                      //                           img: "images/medione.png",
                      //                           songUrl:
                      //                               "https://minder-1254405569.cos.ap-nanjing.myqcloud.com/music/Come%20out%20-%20Vividry.m4a",
                      //                           // duration: "02:10",
                      //                           key: UniqueKey(),
                      //                         ),
                      //                         type:
                      //                             PageTransitionType.scale));
                      //               },
                      //               child: Row(
                      //                 crossAxisAlignment:
                      //                     CrossAxisAlignment.center,
                      //                 children: [
                      //                   Row(
                      //                     children: [
                      //                       const Icon(
                      //                         Icons.timer,
                      //                         size: 26,
                      //                         color: white,
                      //                       ),
                      //                       const SizedBox(
                      //                         width: 10,
                      //                       ),
                      //                       SmallText(
                      //                         text: "60 分钟",
                      //                         color: white,
                      //                         size: 14,
                      //                       ),
                      //                     ],
                      //                   ),
                      //                   Expanded(child: Container()),
                      //                   const Icon(
                      //                     Icons.play_circle_fill,
                      //                     size: 50,
                      //                     color: white,
                      //                   ),
                      //                 ],
                      //               ),
                      //             ),
                      //           ],
                      //         ),
                      //       ],
                      //     ),
                      //   ),
                      // ),
                      Container(
                        height: MediaQuery.of(context).size.height * 0.10,
                        width: MediaQuery.of(context).size.width * 0.85,
                        margin: const EdgeInsets.only(top: 20),
                        // color: black,
                        child: Stack(
                          children: [
                            Container(
                              height:
                                  MediaQuery.of(context).size.height * 0.335,
                              width: MediaQuery.of(context).size.width * 0.85,
                              // color: black,
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(20),
                                image: const DecorationImage(
                                  image: NetworkImage(
                                      'https://minder-1254405569.cos.ap-nanjing.myqcloud.com/cover/cloud_bottom.png'),
                                  fit: BoxFit.fitWidth,
                                ),
                              ),
                            ),
                            Container(
                              height:
                                  MediaQuery.of(context).size.height * 0.3370,
                              width: MediaQuery.of(context).size.width * 0.85,
                              margin: const EdgeInsets.only(
                                  left: 50, right: 125, bottom: 10),
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(20),
                                image: const DecorationImage(
                                  image: NetworkImage(
                                      'https://minder-1254405569.cos.ap-nanjing.myqcloud.com/cover/maotouying.png'),
                                ),
                              ),
                            ),
                            Container(
                              height:
                                  MediaQuery.of(context).size.height * 0.2370,
                              width: MediaQuery.of(context).size.width * 0.85,
                              margin: const EdgeInsets.only(
                                  left: 70, right: 10, bottom: 10),
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(20),
                                image: const DecorationImage(
                                  image: NetworkImage(
                                      'https://minder-1254405569.cos.ap-nanjing.myqcloud.com/cover/breath2.png'),
                                ),
                              ),
                            ),
                            Container(
                              height:
                                  MediaQuery.of(context).size.height * 0.2370,
                              width: MediaQuery.of(context).size.width * 0.85,
                              margin: const EdgeInsets.only(
                                  left: 5, right: 230, bottom: 10),
                              decoration: BoxDecoration(
                                borderRadius: BorderRadius.circular(20),
                                image: const DecorationImage(
                                  image: NetworkImage(
                                      'https://minder-1254405569.cos.ap-nanjing.myqcloud.com/cover/breath3.png'),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Padding(
                    padding: const EdgeInsets.only(left: 10, top: 0),
                    child: Row(
                      children: List.generate(
                        courses.length,
                        (index) {
                          return Padding(
                            padding: const EdgeInsets.only(right: 10),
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
                                    song_type_1[index + 0],
                                    style: TextStyle(
                                        fontSize: 15,
                                        color:
                                            activeMenu1 == index ? white : grey,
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
                        },
                      ),
                    ),
                  ),
                ),
                const SizedBox(
                  height: 10,
                ),
                SizedBox(
                  width: MediaQuery.of(context).size.width * 0.95,
                  child: SingleChildScrollView(
                    scrollDirection: Axis.vertical,
                    // 如果想改回横向滑动，改horizontal,下面的column改为row
                    child: Padding(
                      padding: const EdgeInsets.only(left: 30),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.center,
                        children: List.generate(courses.length, (index) {
                          return Padding(
                            padding: const EdgeInsets.only(
                              right: 0,
                              top: 10,
                              bottom: 10,
                            ),
                            child: GestureDetector(
                              onTap: () {
                                // Navigator.push(
                                //     context,
                                //     PageTransition(
                                //         alignment: Alignment.bottomCenter,
                                //         child: Player(
                                //           title: songs[index].course,
                                //           description: songs[index].description,
                                //           img: songs[index].image,
                                //           songUrl: songs[index].song_url,
                                //           key: UniqueKey(),
                                //         ),
                                //         type: PageTransitionType.scale));
                              },
                              child: Row(
                                children: [
                                  Row(
                                    children: [
                                      Container(
                                        width:
                                            MediaQuery.of(context).size.height *
                                                0.12,
                                        height:
                                            MediaQuery.of(context).size.height *
                                                0.12,
                                        decoration: BoxDecoration(
                                          image: DecorationImage(
                                              image: NetworkImage(
                                                  courses[index].coverImage),
                                              fit: BoxFit.cover),
                                          color: primary,
                                          borderRadius:
                                              BorderRadius.circular(15),
                                        ),
                                      ),
                                      const SizedBox(
                                        width: 20,
                                      ),
                                      Column(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Container(
                                            child: Text(
                                              '${courses[index].id}' +
                                                  '. ' +
                                                  courses[index].name,
                                              maxLines: 1,
                                              overflow: TextOverflow.ellipsis,
                                              textAlign: TextAlign.center,
                                              style: const TextStyle(
                                                  fontSize: 18,
                                                  color: white,
                                                  fontWeight: FontWeight.w600),
                                            ),
                                          ),
                                          // Container(
                                          //   // width:
                                          //   //     MediaQuery.of(context).size.width *
                                          //   //         0.3,
                                          //   child: Text(
                                          //     courses[index].description,
                                          //     style: const TextStyle(
                                          //         fontSize: 16,
                                          //         color: white,
                                          //         fontWeight: FontWeight.w600),
                                          //   ),
                                          // ),
                                          SizedBox(
                                            height: 5,
                                          ),
                                          Container(
                                            // width:
                                            //     MediaQuery.of(context).size.width *
                                            //         0.3,
                                            child: Text(
                                              courses[index].description,
                                              maxLines: 1,
                                              overflow: TextOverflow.ellipsis,
                                              textAlign: TextAlign.center,
                                              style: const TextStyle(
                                                  fontSize: 14,
                                                  color: white,
                                                  fontWeight: FontWeight.w600),
                                            ),
                                          ),
                                        ],
                                      )
                                    ],
                                  ),
                                ],
                              ),
                            ),
                          );
                        }),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  // Widget getBody() {
  //   return SingleChildScrollView(
  //     child: Column(
  //       crossAxisAlignment: CrossAxisAlignment.start,
  //       children: [
  //         Column(
  //           crossAxisAlignment: CrossAxisAlignment.center,
  //           children: [
  //             SingleChildScrollView(
  //               child: Column(
  //                 children: [
  //                   Container(
  //                     width: MediaQuery.of(context).size.width * 0.85,
  //                     height: MediaQuery.of(context).size.height * 0.2369,
  //                     decoration: BoxDecoration(
  //                       gradient: LinearGradient(
  //                         colors: [
  //                           primary.withOpacity(1),
  //                           primarylight.withOpacity(0.9),
  //                         ],
  //                         begin: Alignment.bottomLeft,
  //                         end: Alignment.centerRight,
  //                       ),
  //                       color: primary,
  //                       borderRadius: const BorderRadius.only(
  //                         topLeft: Radius.circular(10),
  //                         bottomLeft: Radius.circular(10),
  //                         bottomRight: Radius.circular(10),
  //                         topRight: Radius.circular(80),
  //                       ),
  //                       boxShadow: [
  //                         BoxShadow(
  //                           offset: const Offset(10, 10),
  //                           blurRadius: 20,
  //                           color: primarylight.withOpacity(0.2),
  //                         ),
  //                       ],
  //                     ),
  //                     child: Container(
  //                       padding:
  //                           const EdgeInsets.only(left: 20, top: 25, right: 20),
  //                       child: Column(
  //                         crossAxisAlignment: CrossAxisAlignment.start,
  //                         children: [
  //                           Bigtext(
  //                             text: "冥想日记 Daily Diary",
  //                             color: white,
  //                           ),
  //                           const SizedBox(
  //                             height: 5,
  //                           ),
  //                           SmallText(
  //                             text: "一种慢生活方式",
  //                             color: white,
  //                             size: 18,
  //                           ),
  //                           const SizedBox(
  //                             height: 35,
  //                           ),
  //                           Column(
  //                             crossAxisAlignment: CrossAxisAlignment.start,
  //                             children: [
  //                               SmallText(
  //                                 text: "冥想基础课-什么是冥想？",
  //                                 color: white,
  //                                 size: 16,
  //                               ),
  //                               InkWell(
  //                                 onTap: () {
  //                                   Navigator.push(
  //                                       context,
  //                                       PageTransition(
  //                                           alignment: Alignment.bottomCenter,
  //                                           child: Player(
  //                                             title: "什么是冥想",
  //                                             color: primary,
  //                                             description: '冥想的好处和如何快速冥想',
  //                                             img: "images/medione.png",
  //                                             songUrl:
  //                                                 "https://minder-1254405569.cos.ap-nanjing.myqcloud.com/music/Come%20out%20-%20Vividry.m4a",
  //                                             duration: "02:10",
  //                                             key: UniqueKey(),
  //                                           ),
  //                                           type: PageTransitionType.scale));
  //                                 },
  //                                 child: Row(
  //                                   crossAxisAlignment:
  //                                       CrossAxisAlignment.center,
  //                                   children: [
  //                                     Row(
  //                                       children: [
  //                                         const Icon(
  //                                           Icons.timer,
  //                                           size: 26,
  //                                           color: white,
  //                                         ),
  //                                         const SizedBox(
  //                                           width: 10,
  //                                         ),
  //                                         SmallText(
  //                                           text: "60 分钟",
  //                                           color: white,
  //                                           size: 14,
  //                                         ),
  //                                       ],
  //                                     ),
  //                                     Expanded(child: Container()),
  //                                     const Icon(
  //                                       Icons.play_circle_fill,
  //                                       size: 50,
  //                                       color: white,
  //                                     ),
  //                                   ],
  //                                 ),
  //                               ),
  //                             ],
  //                           ),
  //                         ],
  //                       ),
  //                     ),
  //                   ),
  //                   Container(
  //                     height: MediaQuery.of(context).size.height * 0.10,
  //                     width: MediaQuery.of(context).size.width * 0.85,
  //                     margin: const EdgeInsets.only(top: 20),
  //                     // color: black,
  //                     child: Stack(
  //                       children: [
  //                         Container(
  //                           height: MediaQuery.of(context).size.height * 0.335,
  //                           width: MediaQuery.of(context).size.width * 0.85,
  //                           // color: black,
  //                           decoration: BoxDecoration(
  //                             borderRadius: BorderRadius.circular(20),
  //                             image: const DecorationImage(
  //                               image: AssetImage('images/cloud_bottom.png'),
  //                               fit: BoxFit.fitWidth,
  //                             ),
  //                           ),
  //                         ),
  //                         Container(
  //                           height: MediaQuery.of(context).size.height * 0.3370,
  //                           width: MediaQuery.of(context).size.width * 0.85,
  //                           margin: const EdgeInsets.only(
  //                               left: 50, right: 125, bottom: 10),
  //                           decoration: BoxDecoration(
  //                             borderRadius: BorderRadius.circular(20),
  //                             image: const DecorationImage(
  //                               image: AssetImage('images/maotouying.png'),
  //                             ),
  //                           ),
  //                         ),
  //                         Container(
  //                           height: MediaQuery.of(context).size.height * 0.2370,
  //                           width: MediaQuery.of(context).size.width * 0.85,
  //                           margin: const EdgeInsets.only(
  //                               left: 70, right: 10, bottom: 10),
  //                           decoration: BoxDecoration(
  //                             borderRadius: BorderRadius.circular(20),
  //                             image: const DecorationImage(
  //                               image: AssetImage('images/breath2.png'),
  //                             ),
  //                           ),
  //                         ),
  //                         Container(
  //                           height: MediaQuery.of(context).size.height * 0.2370,
  //                           width: MediaQuery.of(context).size.width * 0.85,
  //                           margin: const EdgeInsets.only(
  //                               left: 5, right: 230, bottom: 10),
  //                           decoration: BoxDecoration(
  //                             borderRadius: BorderRadius.circular(20),
  //                             image: const DecorationImage(
  //                               image: AssetImage('images/breath3.png'),
  //                             ),
  //                           ),
  //                         ),
  //                       ],
  //                     ),
  //                   ),
  //                 ],
  //               ),
  //             ),
  //             SingleChildScrollView(
  //               scrollDirection: Axis.horizontal,
  //               child: Padding(
  //                 padding: const EdgeInsets.only(left: 30, top: 0),
  //                 child: Row(
  //                     children: List.generate(basics_1.length, (index) {
  //                   return Padding(
  //                     padding: const EdgeInsets.only(right: 25),
  //                     child: GestureDetector(
  //                       onTap: () {
  //                         setState(() {
  //                           activeMenu1 = index;
  //                         });
  //                       },
  //                       child: Column(
  //                         crossAxisAlignment: CrossAxisAlignment.start,
  //                         children: [
  //                           Text(
  //                             basics_1[index],
  //                             style: TextStyle(
  //                                 fontSize: 15,
  //                                 color: activeMenu1 == index ? white : grey,
  //                                 fontWeight: FontWeight.w600),
  //                           ),
  //                           const SizedBox(
  //                             height: 3,
  //                           ),
  //                           activeMenu1 == index
  //                               ? Container(
  //                                   width: 10,
  //                                   height: 3,
  //                                   decoration: BoxDecoration(
  //                                       color: primary,
  //                                       borderRadius: BorderRadius.circular(5)),
  //                                 )
  //                               : Container()
  //                         ],
  //                       ),
  //                     ),
  //                   );
  //                 })),
  //               ),
  //             ),
  //             const SizedBox(
  //               height: 10,
  //             ),
  //             SizedBox(
  //               width: MediaQuery.of(context).size.width * 0.95,
  //               child: SingleChildScrollView(
  //                 scrollDirection: Axis.vertical,
  //                 // 如果想改回横向滑动，改horizontal,下面的column改为row
  //                 child: Padding(
  //                   padding: const EdgeInsets.only(left: 30),
  //                   child: Column(
  //                     crossAxisAlignment: CrossAxisAlignment.center,
  //                     children: List.generate(course.length, (index) {
  //                       return Padding(
  //                         padding: const EdgeInsets.only(
  //                           right: 0,
  //                           top: 10,
  //                           bottom: 10,
  //                         ),
  //                         child: GestureDetector(
  //                           onTap: () {
  //                             Navigator.push(
  //                                 context,
  //                                 PageTransition(
  //                                     alignment: Alignment.bottomCenter,
  //                                     child: Player(
  //                                       title: course[index]['title'],
  //                                       color: course[index]['color'],
  //                                       description: course[index]
  //                                           ['description'],
  //                                       img: course[index]['img'],
  //                                       songUrl: course[index]['song_url'],
  //                                       duration: course[index]['duration'],
  //                                       key: UniqueKey(),
  //                                     ),
  //                                     type: PageTransitionType.scale));
  //                           },
  //                           child: Row(
  //                             children: [
  //                               Row(
  //                                 children: [
  //                                   Container(
  //                                     width:
  //                                         MediaQuery.of(context).size.height *
  //                                             0.12,
  //                                     height:
  //                                         MediaQuery.of(context).size.height *
  //                                             0.12,
  //                                     decoration: BoxDecoration(
  //                                         image: DecorationImage(
  //                                             image: AssetImage(
  //                                                 course[index]['img']),
  //                                             fit: BoxFit.cover),
  //                                         color: primary,
  //                                         borderRadius:
  //                                             BorderRadius.circular(15)),
  //                                   ),
  //                                   const SizedBox(
  //                                     width: 20,
  //                                   ),
  //                                   Column(
  //                                     crossAxisAlignment:
  //                                         CrossAxisAlignment.start,
  //                                     children: [
  //                                       Container(
  //                                         // width:
  //                                         //     MediaQuery.of(context).size.width *
  //                                         //         0.3,
  //                                         child: Text(
  //                                           course[index]['title'],
  //                                           style: const TextStyle(
  //                                               fontSize: 18,
  //                                               color: white,
  //                                               fontWeight: FontWeight.w600),
  //                                         ),
  //                                       ),
  //                                       SizedBox(
  //                                         height: 5,
  //                                       ),
  //                                       Container(
  //                                         // width:
  //                                         //     MediaQuery.of(context).size.width *
  //                                         //         0.3,
  //                                         child: Text(
  //                                           course[index]['description'],
  //                                           maxLines: 1,
  //                                           textAlign: TextAlign.center,
  //                                           style: const TextStyle(
  //                                               fontSize: 14,
  //                                               color: white,
  //                                               fontWeight: FontWeight.w600),
  //                                         ),
  //                                       ),
  //                                     ],
  //                                   )
  //                                 ],
  //                               ),
  //                             ],
  //                           ),
  //                         ),
  //                       );
  //                     }),
  //                   ),
  //                 ),
  //               ),
  //             ),
  //           ],
  //         ),
  //       ],
  //     ),
  //   );
  // }
}
