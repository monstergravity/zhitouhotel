import 'package:newkut/json/dairy_updates.dart';
import 'package:newkut/widget/news_card.dart';
import 'package:flutter/material.dart';

//change to community statefulwidget

class Community extends StatefulWidget {
  const Community({Key? key}) : super(key: key);

  @override
  State<Community> createState() => _CommunityState();
}

class _CommunityState extends State<Community> {
  final DairyUpdates dairyUpdater = DairyUpdates();
  // ignore: non_constant_identifier_names
  List _Updates = [];

  @override
  initState() {
    super.initState();
    _Updates = dairyUpdater.getUpdates();
  }

  void postComment(int postId, String comment, String author) {
    setState(() {
      _Updates = dairyUpdater.addComment(postId, comment, author);
      // print(_Updates);
    });
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: ListView.builder(
        padding: const EdgeInsets.all(8),
        itemCount: _Updates.length,
        itemBuilder: (BuildContext context, int index) {
          return NewsCard(
            id: _Updates[index]["id"],
            author: _Updates[index]["author"],
            image: _Updates[index]["image"],
            content: _Updates[index]["content"],
            authorImage: _Updates[index]["authorImage"],
            comments: _Updates[index]["comments"],
            postComment: postComment,
          );
        },
      ),
    );
  }
}
