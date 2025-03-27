import 'package:get/get_connect.dart';
import 'package:get/get_state_manager/get_state_manager.dart';
import 'package:newkut/api/api_client.dart';
import 'package:newkut/constants/constants.dart';

class LessonListRepo extends GetxService {
  final ApiClient apiClient;
  LessonListRepo({required this.apiClient});

  Future<Response> getLessonList() async {
    return await apiClient.getData("album-list");
  }
}
