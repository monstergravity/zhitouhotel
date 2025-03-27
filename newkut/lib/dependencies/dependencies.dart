import 'package:get/get.dart';
import 'package:newkut/api/api_client.dart';
import 'package:newkut/controllers/lesson_list.dart';
import 'package:newkut/repository/api_repo.dart';
import 'package:newkut/constants/constants.dart';

Future<void> init() async {
  //api client
  Get.lazyPut(() => ApiClient(appBaseUrl: AppConstants.BASE_URL));

  //repos
  Get.lazyPut(() => LessonListRepo(apiClient: Get.find()));

  //controllers
  Get.lazyPut(() => LessonListController(lessonListRepo: Get.find()));
}
