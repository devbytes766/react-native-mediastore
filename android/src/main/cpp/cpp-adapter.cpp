#include <jni.h>
#include "mediastoreOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::mediastore::initialize(vm);
}
