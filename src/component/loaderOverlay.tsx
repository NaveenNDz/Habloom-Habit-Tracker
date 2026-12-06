import { useLoader } from "@/hook/useLoader";
import { ActivityIndicator, Modal, Text, View } from "react-native";

const LoaderOverlay = () => {
  const { isLoading } = useLoader();

  return (
    <Modal transparent animationType="fade" visible={isLoading}>
      <View className="flex-1 items-center justify-center bg-black/30">
        <View className="items-center rounded-3xl bg-white px-8 py-6">
          <ActivityIndicator size="large" color="#526B55" />
          <Text className="mt-3 text-sm font-medium text-[#526B55]">
            Please wait...
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default LoaderOverlay;