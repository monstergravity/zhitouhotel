import 'package:get/get_connect.dart';
import 'package:get/get_state_manager/get_state_manager.dart';
import 'package:newkut/models/model.dart';
import 'package:newkut/repository/api_repo.dart';

class LessonListController extends GetxService {
  final LessonListRepo lessonListRepo;

  LessonListController({required this.lessonListRepo});
  List<dynamic> _lessonList = [];
  List<dynamic> get lessonList => _lessonList;

  Future<void> getLessonList() async {
    Response response = await lessonListRepo.getLessonList();
    if (response.statusCode == 200) {
      print('got you');
      _lessonList = [];
      _lessonList.addAll(Album.fromJson(response.body).songs);
      print(_lessonList);
      // update();
      //update这里报错
    } else {}
  }
}
