import { useLoader } from "@/hook/useLoader";

import {
  ActivityIndicator,
  Modal,
  Text,
  View,
} from "react-native";

const LoaderOverlay = () => {

  const { isLoading } = useLoader();

  return (
    <Modal
      transparent
      animationType="fade"
      visible={isLoading}
    >
      <View className="items-center justify-center flex-1 bg-black/30">

        <View className="items-center px-8 py-6 bg-white dark:bg-[#1D251F] rounded-3xl">

          <ActivityIndicator size="large" color="#526B55" />

          <Text className="mt-3 text-sm font-medium text-[#526B55] dark:text-[#A7C5A8]">
            Please wait...
          </Text>

        </View>

      </View>
    </Modal>
  );
};

export default LoaderOverlay;
