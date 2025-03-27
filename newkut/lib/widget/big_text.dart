import 'package:flutter/material.dart';

class Bigtext extends StatelessWidget {
  Bigtext(
      {Key? key,
      this.color = const Color(0xff5F65BF),
      required this.text,
      this.size = 20,
      this.overflow = TextOverflow.ellipsis})
      : super(key: key);

  Color? color;
  final String text;
  double size;
  TextOverflow overflow;

  @override
  Widget build(BuildContext context) {
    return Text(
      text,
      maxLines: 1,
      overflow: overflow,
      style:
          TextStyle(color: color, fontWeight: FontWeight.w500, fontSize: size),
    );
  }
}
